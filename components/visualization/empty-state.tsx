"use client"

import { BarChart3, LineChart, PieChart, Table2 } from "lucide-react"

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="mb-6 grid grid-cols-2 gap-3">
        <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-border bg-card">
          <BarChart3 className="h-7 w-7 text-muted-foreground" />
        </div>
        <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-border bg-card">
          <LineChart className="h-7 w-7 text-muted-foreground" />
        </div>
        <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-border bg-card">
          <PieChart className="h-7 w-7 text-muted-foreground" />
        </div>
        <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-border bg-card">
          <Table2 className="h-7 w-7 text-muted-foreground" />
        </div>
      </div>
      <h3 className="mb-2 text-lg font-medium">Visualization Area</h3>
      <p className="max-w-sm text-sm text-muted-foreground">
        Ask questions in the chat to generate charts, tables, and insights from your enterprise data.
      </p>
    </div>
  )
}
