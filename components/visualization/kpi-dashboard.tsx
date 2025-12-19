"use client"

import { TrendingUp, TrendingDown, Hash } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface KPIDataRow {
  label: string
  value: number
  change?: number
}

interface KPIDashboardProps {
  data?: Record<string, any>[]
}

function deriveKPIs(data: Record<string, any>[]): KPIDataRow[] {
  const rows = data ?? []
  if (!rows.length) return []
  const sample = rows[0]
  const numericFields = Object.keys(sample).filter((k) => typeof sample[k] === "number").slice(0, 4)
  return numericFields.map((field) => ({
    label: field.replace(/_/g, " "),
    value: Number(sample[field]),
  }))
}

export function KPIDashboard({ data = [] }: KPIDashboardProps) {
  const kpis = deriveKPIs(data)

  if (!kpis.length) {
    return (
      <div className="rounded-lg border border-border bg-card p-6 text-sm text-muted-foreground">
        No KPI data provided. Ask for numeric rollups or switch to a chart/table.
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {kpis.map((kpi) => (
        <Card key={kpi.label} className="border-border bg-card">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{kpi.label}</p>
                <p className="mt-2 text-3xl font-bold tracking-tight">
                  {Math.abs(kpi.value) >= 1_000_000
                    ? `$${(kpi.value / 1_000_000).toFixed(2)}M`
                    : Math.abs(kpi.value) >= 1_000
                      ? `$${(kpi.value / 1_000).toFixed(1)}k`
                      : kpi.value.toLocaleString()}
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                <Hash className="h-5 w-5 text-foreground" />
              </div>
            </div>
            {typeof kpi.change === "number" && (
              <div className="mt-4 flex items-center gap-1">
                {kpi.change >= 0 ? (
                  <TrendingUp className="h-4 w-4 text-emerald-500" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-500" />
                )}
                <span className={cn("text-sm font-medium", kpi.change >= 0 ? "text-emerald-500" : "text-red-500")}>
                  {kpi.change >= 0 ? "+" : ""}
                  {kpi.change}%
                </span>
                <span className="text-sm text-muted-foreground">vs prior period</span>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
