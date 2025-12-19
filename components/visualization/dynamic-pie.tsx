"use client"

import { useMemo } from "react"
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"
import { Card, CardContent } from "@/components/ui/card"

const DEFAULT_COLORS = ["#7dd3fc", "#c4b5fd", "#f9a8d4", "#f97316", "#a3e635", "#22d3ee", "#facc15"]

interface DynamicPieProps {
  data: Record<string, any>[]
  labelKey?: string
  valueKey?: string
}

export function DynamicPie({ data, labelKey, valueKey }: DynamicPieProps) {
  const { labelField, valueField } = useMemo(() => {
    if (!data?.length) return { labelField: undefined, valueField: undefined }
    const sample = data[0]
    const keys = Object.keys(sample)
    const numericKey =
      valueKey ??
      keys.find((k) => typeof sample[k] === "number") ??
      keys.find((k) => !Number.isNaN(Number(sample[k])))
    const labelCandidate =
      labelKey ?? keys.find((k) => typeof sample[k] !== "number") ?? keys.find((k) => k !== numericKey)
    return { labelField: labelCandidate, valueField: numericKey }
  }, [data, labelKey, valueKey])

  if (!labelField || !valueField) {
    return (
      <div className="rounded-lg border border-border bg-card p-6 text-sm text-muted-foreground">
        Unable to render pie chart (missing label or value column).
      </div>
    )
  }

  return (
    <Card className="border-border bg-card">
      <CardContent className="pt-6">
        <ResponsiveContainer width="100%" height={420}>
          <PieChart>
            <Pie
              data={data}
              dataKey={valueField}
              nameKey={labelField}
              outerRadius="80%"
              innerRadius="55%"
              stroke="#1f1f1f"
              strokeWidth={1}
            >
              {data.map((_, idx) => (
                <Cell key={idx} fill={DEFAULT_COLORS[idx % DEFAULT_COLORS.length]} />
              ))}
            </Pie>
            <Legend
              verticalAlign="bottom"
              height={32}
              formatter={(value: any) => <span className="text-xs text-muted-foreground">{String(value)}</span>}
            />
            <Tooltip
              formatter={(value: any, name: string, props) => {
                const v = typeof value === "number" ? value.toLocaleString() : value
                return [v, props?.payload?.[labelField] ?? name]
              }}
              contentStyle={{
                backgroundColor: "#1a1a1a",
                border: "1px solid #333",
                borderRadius: "8px",
                color: "#fff",
              }}
              itemStyle={{ color: "#fff" }}
              labelStyle={{ color: "#fff" }}
            />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
