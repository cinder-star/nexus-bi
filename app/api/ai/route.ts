import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { openrouter, OPENROUTER_MODEL } from "@/lib/ai/openrouter";
import { schemaExplanation } from "@/lib/db/metadata";
import { db } from "@/lib/db/client";

const allowedCharts = new Set([
  "table",
  "bar-chart",
  "line-chart",
  "pie-chart",
  "kpi",
  "document",
]);

export async function POST(req: Request) {
  try {
    const { query, history } = await req.json();

    if (!process.env.OPENROUTER_API_KEY) {
      return NextResponse.json(
        { error: "Missing OPENROUTER_API_KEY" },
        { status: 500 }
      );
    }

    const completion = await openrouter.chat.completions.create({
      model: OPENROUTER_MODEL,
      temperature: 0.2,
      max_tokens: 600,
      messages: [
        {
          role: "system" as const,
          content:
            'You are Nexus BI, a sales analytics copilot. Respond ONLY with valid JSON matching: {"title":string,"description":string,"chartType":"table"|"bar-chart"|"line-chart"|"pie-chart","sql":string,"xKey"?:string,"yKeys"?:string[]}. Use snake_case and exact enum/column names from the schema (e.g., users.full_name not users.name; opportunities.stage/status/probability/amount; opportunity_line_items.line_amount/discount_pct; subscriptions.arr/mrr/status/billing_period; invoices.status; payments.status/method). opportunities.status must be one of open|won|lost. opportunities.stage may be qualification|discovery|proposal|negotiation|closed_won|closed_lost. SQL must be a single SELECT without semicolons or mutations; no LIMIT over 200.',
        },
        {
          role: "system" as const,
          content: `Database schema context:\n${schemaExplanation}`,
        },
        ...(Array.isArray(history)
          ? history.map((m: { role: string; content: string }) => ({
              role: m.role === "assistant" ? "assistant" : "user",
              content: m.content,
            }))
          : []),
        { role: "user" as const, content: query },
      ],
      response_format: { type: "json_object" },
    });

    const content = completion.choices?.[0]?.message?.content;
    if (!content) {
      throw new Error("No content returned from model");
    }

    const parsed = JSON.parse(content) as {
      title?: string;
      description?: string;
      chartType?: string;
      sql?: string;
      xKey?: string;
      yKeys?: string[];
    };

    if (!parsed.sql || !parsed.chartType) {
      throw new Error("Missing sql or chartType from AI");
    }

    let sqlText = parsed.sql.trim();
    sqlText = sqlText.replace(/'closed_won'/gi, "'won'").replace(/'closed_lost'/gi, "'lost'");
    if (!sqlText.toLowerCase().startsWith("select")) {
      throw new Error("Only SELECT statements are allowed");
    }
    if (sqlText.includes(";")) {
      sqlText = sqlText.replace(/;/g, "");
    }

    const chartType = allowedCharts.has(parsed.chartType)
      ? parsed.chartType
      : "pie-chart";

    const coerceValue = (value: any) => {
      if (typeof value === "string" && /^-?\d+(\.\d+)?$/.test(value)) return Number(value);
      if (typeof value === "bigint") return Number(value);
      return value;
    };

    let data: Record<string, any>[] = [];
    try {
      console.log("Executing AI-generated SQL:", sqlText);
      const result = await db.execute(sql.raw(sqlText));
      const rows = Array.isArray((result as any).rows) ? (result as any).rows : [];
      data = rows.map((row: Record<string, any>) =>
        Object.fromEntries(Object.entries(row).map(([k, v]) => [k, coerceValue(v)]))
      );
    } catch (err) {
      console.error("SQL execution error", err);
      return NextResponse.json(
        {
          error: "Query failed",
          details:
            "AI-generated SQL could not be executed. Please rephrase your question.",
        },
        { status: 400 }
      );
    }

    const inferKeys = () => {
      if (!data.length) return { xKey: parsed.xKey, yKeys: parsed.yKeys };
      const sample = data[0];
      const keys = Object.keys(sample);
      const x = parsed.xKey ?? keys.find((k) => typeof sample[k] !== "number") ?? keys[0];
      const ys =
        (parsed.yKeys && parsed.yKeys.length
          ? parsed.yKeys
          : keys.filter((k) => k !== x && typeof sample[k] === "number").slice(0, 3)) || [];
      return { xKey: x, yKeys: ys };
    };

    const inferred = inferKeys();

    const visualization = {
      type: chartType,
      title: parsed.title ?? "Visualization",
      description: parsed.description ?? "AI-generated result",
      sql: sqlText,
      data,
      xKey: inferred.xKey,
      yKeys: inferred.yKeys,
    };

    return NextResponse.json({
      response: parsed.description ?? "Here is the requested visualization.",
      visualization,
    });
  } catch (error) {
    console.error("OpenRouter error", error);
    return NextResponse.json({ error: "AI request failed" }, { status: 500 });
  }
}
