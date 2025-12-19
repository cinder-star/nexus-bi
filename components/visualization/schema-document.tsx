"use client"

import { Database, Table2, Key, Link2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { databaseSchema } from "@/lib/db/metadata"

export function SchemaDocument() {
  const tableCount = Object.keys(databaseSchema.tables).length

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-foreground">
          <Database className="h-5 w-5 text-background" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">{databaseSchema.name}</h3>
          <p className="text-sm text-muted-foreground">
            {tableCount} tables • Sales CRM Analytics Platform
          </p>
        </div>
      </div>

      <div className="grid gap-4">
        {Object.entries(databaseSchema.tables).map(([tableName, table]) => (
          <Card key={tableName} className="border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Table2 className="h-4 w-4 text-muted-foreground" />
                {tableName}
              </CardTitle>
              <p className="text-sm text-muted-foreground">{table.description}</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {Object.entries(table.columns).map(([columnName, column]) => (
                  <div
                    key={columnName}
                    className="flex items-center justify-between rounded-md bg-accent/50 px-3 py-2 text-sm"
                  >
                    <div className="flex items-center gap-2">
                      {column.primary && <Key className="h-3 w-3 text-amber-500" />}
                      {column.foreign_key && <Link2 className="h-3 w-3 text-blue-500" />}
                      <span className="font-medium">{columnName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="font-mono text-xs">
                        {column.type}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
