"use client"

import { useMemo } from "react"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { Card, CardContent } from "@/components/ui/card"

type ChartKind = "bar-chart" | "line-chart"

interface DynamicChartProps {
  type: ChartKind
  data: Record<string, any>[]
  xKey?: string
  yKeys?: string[]
}

export function DynamicChart({ type, data, xKey, yKeys }: DynamicChartProps) {
  const { xField, yFields } = useMemo(() => {
    if (!data?.length) return { xField: undefined, yFields: [] as string[] }
    const sample = data[0]
    const keys = Object.keys(sample)
    const xCandidate = xKey ?? keys.find((k) => typeof sample[k] !== "number") ?? keys[0]
    const yCandidate =
      yKeys && yKeys.length
        ? yKeys
        : keys.filter((k) => k !== xCandidate && typeof sample[k] === "number").slice(0, 3)
    return { xField: xCandidate, yFields: yCandidate }
  }, [data, xKey, yKeys])

  if (!xField || !yFields.length || !data?.length) {
    return (
      <div className="rounded-lg border border-border bg-card p-6 text-sm text-muted-foreground">
        No chartable data returned. Ask for numeric metrics or switch to a table.
      </div>
    )
  }

  const ChartComp = type === "line-chart" ? LineChart : BarChart
  const SeriesComp = type === "line-chart" ? Line : Bar

  return (
    <Card className="border-border bg-card">
      <CardContent className="pt-6">
        <ResponsiveContainer width="100%" height={420}>
          <ChartComp data={data} margin={{ top: 10, right: 24, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
            {xField && (
              <XAxis dataKey={xField} stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
            )}
            <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1a1a1a",
                border: "1px solid #333",
                borderRadius: "8px",
                color: "#fff",
              }}
              itemStyle={{ color: "#fff" }}
              labelStyle={{ color: "#fff" }}
            />
            {yFields.map((field, idx) => (
              <SeriesComp
                key={field}
                type="monotone"
                dataKey={field}
                strokeWidth={2}
                stroke={type === "line-chart" ? "#ffffff" : undefined}
                fill={type === "bar-chart" ? ["#fff", "#aaa", "#777"][idx % 3] : undefined}
                dot={type === "line-chart"}
              />
            ))}
            {type === "line-chart" && yFields.length === 1 && (
              <Area
                type="monotone"
                dataKey={yFields[0]}
                stroke="#ffffff"
                fill="url(#areaFill)"
                fillOpacity={0.2}
              />
            )}
          </ChartComp>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
