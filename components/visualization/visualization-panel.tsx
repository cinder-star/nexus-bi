"use client"

import { useState } from "react"
import { Code2, BarChart3 } from "lucide-react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { ToolResult } from "@/lib/ai-tools"
import { DataTable } from "./data-table"
import { KPIDashboard } from "./kpi-dashboard"
import { SchemaDocument } from "./schema-document"
import { EmptyState } from "./empty-state"
import { SQLViewer } from "./sql-viewer"
import { DynamicChart } from "./dynamic-chart"
import { DynamicPie } from "./dynamic-pie"

interface VisualizationPanelProps {
  visualization: ToolResult | null
}

export function VisualizationPanel({ visualization }: VisualizationPanelProps) {
  const [activeTab, setActiveTab] = useState<"visualization" | "sql">("visualization")

  if (!visualization) {
    return (
      <div className="flex flex-1 items-center justify-center bg-background">
        <EmptyState />
      </div>
    )
  }

  const vizData = Array.isArray(visualization.data) ? (visualization.data as Record<string, any>[]) : []
  const hasData = vizData.length > 0

  const renderVisualization = () => {
    switch (visualization.type) {
      case "line-chart":
      case "bar-chart":
        return hasData ? (
          <DynamicChart type={visualization.type} data={vizData} xKey={visualization.xKey} yKeys={visualization.yKeys} />
        ) : (
          <EmptyState />
        )
      case "pie-chart":
        return hasData ? (
          <DynamicPie data={vizData} labelKey={visualization.xKey} valueKey={visualization.yKeys?.[0]} />
        ) : (
          <EmptyState />
        )
      case "table":
        return <DataTable data={vizData} />
      case "kpi":
        return hasData ? <KPIDashboard data={vizData} /> : <EmptyState />
      case "document":
        return <SchemaDocument />
      default:
        return <EmptyState />
    }
  }

  return (
    <div className="flex flex-1 min-h-0 flex-col bg-background">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-6 py-4">
        <div>
          <h2 className="text-lg font-semibold">{visualization.title}</h2>
          <p className="text-sm text-muted-foreground">{visualization.description}</p>
        </div>
        <div className="flex items-center gap-2">
          {visualization.sql && (
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "visualization" | "sql")}>
              <TabsList className="h-8">
                <TabsTrigger value="visualization" className="h-6 gap-1.5 px-2 text-xs">
                  <BarChart3 className="h-3 w-3" />
                  Visualization
                </TabsTrigger>
                <TabsTrigger value="sql" className="h-6 gap-1.5 px-2 text-xs">
                  <Code2 className="h-3 w-3" />
                  Query
                </TabsTrigger>
              </TabsList>
            </Tabs>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        {activeTab === "visualization" ? (
          renderVisualization()
        ) : visualization.sql ? (
          <SQLViewer sql={visualization.sql} />
        ) : null}
      </div>
    </div>
  )
}
