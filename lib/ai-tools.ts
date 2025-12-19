// AI tool definitions for NL2SQL and visualization generation

export type VisualizationType = "bar-chart" | "line-chart" | "pie-chart" | "table" | "kpi" | "document"

export interface ToolResult {
  type: VisualizationType
  title: string
  description: string
  data?: unknown
  sql?: string
  document?: string
  xKey?: string
  yKeys?: string[]
}

export interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  visualization?: ToolResult
  timestamp: Date
}

export interface ConversationHistory {
  id: string
  title: string
  messages: Message[]
  createdAt: Date
  updatedAt: Date
}

export async function getAIResponse(
  query: string,
  history: Message[] = [],
): Promise<{ response: string; visualization?: ToolResult }> {
  try {
    const res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query,
        history: history.map((m) => ({ role: m.role, content: m.content })),
      }),
    })

    if (!res.ok) {
      throw new Error(`AI request failed with status ${res.status}`)
    }

    const data = (await res.json()) as { response?: string; visualization?: ToolResult }
    return {
      response: data.response ?? "I generated a visualization based on your query.",
      visualization: data.visualization,
    }
  } catch (error) {
    console.error("AI response fallback", error)
    return {
      response: "I had an issue running that query. Please try again or adjust the request.",
    }
  }
}
