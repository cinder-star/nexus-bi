"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface DataTableProps {
  data?: Record<string, any>[]
}

function formatValue(value: any) {
  if (typeof value === "number") {
    if (Math.abs(value) > 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`
    if (Math.abs(value) > 1_000) return `$${(value / 1_000).toFixed(1)}k`
    return value.toLocaleString()
  }
  if (value instanceof Date) return value.toLocaleDateString()
  return String(value)
}

export function DataTable({ data = [] }: DataTableProps) {
  if (!data.length) {
    return (
      <div className="rounded-lg border border-border bg-card p-6 text-sm text-muted-foreground">
        No data returned for this query.
      </div>
    )
  }

  const columns = Object.keys(data[0] ?? {})

  return (
    <div className="rounded-lg border border-border">
      <Table>
        <TableHeader>
          <TableRow className="border-border hover:bg-transparent">
            {columns.map((col) => (
              <TableHead key={col} className="text-muted-foreground">
                {col}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row, rowIdx) => (
            <TableRow key={rowIdx} className="border-border">
              {columns.map((col) => {
                const value = row[col]
                const isTag = typeof value === "string" && value.length < 32 && !value.match(/[0-9]/)
                return (
                  <TableCell key={col} className={cn("text-sm", typeof value === "number" && "text-right font-medium")}>
                    {isTag ? (
                      <Badge variant="secondary" className="font-normal">
                        {value}
                      </Badge>
                    ) : (
                      formatValue(value)
                    )}
                  </TableCell>
                )
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
