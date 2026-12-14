"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { EmptyState, FixtureBanner } from "@/components/ui/state-panels";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { FIXTURE_ADMIN_AUDIT_LOGS } from "@/lib/fixtures/learntrack-fixtures";

export default function AdminAuditLogsPage() {
  const [query, setQuery] = React.useState("");

  const filteredLogs = FIXTURE_ADMIN_AUDIT_LOGS.filter((log) => {
    if (!query.trim()) return true;
    const q = query.trim().toLowerCase();
    return (
      log.action.toLowerCase().includes(q) ||
      log.actorEmail.toLowerCase().includes(q) ||
      log.summary.toLowerCase().includes(q)
    );
  });

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <FixtureBanner label="Audit log entries are rendered from temporary UI fixtures." />

      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Audit Logs</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Immutable log of administrative mutations, quota adjustments, and security actions.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <CardTitle>Security &amp; Operations Trail</CardTitle>
            <CardDescription>{filteredLogs.length} events shown</CardDescription>
          </div>
          <div className="relative w-64">
            <Search className="pointer-events-none absolute top-2.5 left-3 size-4 text-muted-foreground" />
            <Input
              aria-label="Filter audit logs"
              placeholder="Filter action, actor, or summary..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="pl-9"
            />
          </div>
        </CardHeader>

        <CardContent>
          {filteredLogs.length === 0 ? (
            <EmptyState
              title="No matching audit events"
              description="Clear the filter to see all recorded audit log entries."
              actionLabel="Clear filter"
              onAction={() => setQuery("")}
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Actor</TableHead>
                  <TableHead>Target</TableHead>
                  <TableHead>Summary</TableHead>
                  <TableHead className="text-right">IP</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {log.createdAt}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-mono text-[11px]">
                        {log.action}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs">{log.actorEmail}</TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {log.targetType}:{log.targetId}
                    </TableCell>
                    <TableCell className="max-w-sm text-xs">{log.summary}</TableCell>
                    <TableCell className="text-right font-mono text-xs text-muted-foreground">
                      {log.ipAddress}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
