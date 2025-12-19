"use client"

import { User, Bot, BarChart3, Table2, FileText, PieChart, LineChart, LayoutDashboard } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Message } from "@/lib/ai-tools"

interface ChatMessageProps {
  message: Message
}

const visualizationIcons = {
  "bar-chart": BarChart3,
  "line-chart": LineChart,
  "pie-chart": PieChart,
  table: Table2,
  kpi: LayoutDashboard,
  document: FileText,
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user"
  const Icon = message.visualization ? visualizationIcons[message.visualization.type] : null

  // Simple markdown-like rendering for bold text
  const renderContent = (content: string) => {
    const parts = content.split(/(\*\*[^*]+\*\*)/g)
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={i} className="font-semibold text-foreground">
            {part.slice(2, -2)}
          </strong>
        )
      }
      return part
    })
  }

  return (
    <div className={cn("flex gap-3", isUser && "flex-row-reverse")}>
      <div
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
          isUser ? "bg-foreground" : "bg-accent",
        )}
      >
        {isUser ? <User className="h-4 w-4 text-background" /> : <Bot className="h-4 w-4 text-foreground" />}
      </div>
      <div className={cn("flex flex-col gap-2", isUser && "items-end")}>
        <div
          className={cn(
            "rounded-lg px-3 py-2 text-sm",
            isUser ? "bg-foreground text-background" : "bg-accent text-foreground",
          )}
        >
          {renderContent(message.content)}
        </div>
        {message.visualization && Icon && (
          <div className="flex items-center gap-2 rounded-md border border-border bg-background px-3 py-2 text-xs">
            <Icon className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-muted-foreground">Generated:</span>
            <span className="font-medium">{message.visualization.title}</span>
          </div>
        )}
      </div>
    </div>
  )
}
