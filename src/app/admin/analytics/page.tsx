"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FixtureBanner } from "@/components/ui/state-panels";
import { useIsClient } from "@/hooks/use-is-client";
import { FIXTURE_ADMIN_PLATFORM_SERIES } from "@/lib/fixtures/learntrack-fixtures";

export default function AdminAnalyticsPage() {
  const mounted = useIsClient();

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <FixtureBanner label="Platform analytics charts are rendered from temporary UI fixtures." />

      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Platform Analytics</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Track monthly active learners, study hours logged, and YouTube playlist imports.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Active Learners Growth</CardTitle>
            <CardDescription>Monthly active accounts across the past 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            {!mounted ? (
              <div className="h-64 w-full animate-pulse rounded-lg bg-muted/60" />
            ) : (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={FIXTURE_ADMIN_PLATFORM_SERIES}
                    margin={{ top: 10, right: 12, left: -10, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                    <XAxis
                      dataKey="month"
                      tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--card)",
                        borderColor: "var(--border)",
                        borderRadius: "8px",
                        fontSize: "12px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="activeUsers"
                      name="Active Users"
                      stroke="var(--primary)"
                      strokeWidth={2.5}
                      dot={{ r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Playlists Imported per Month</CardTitle>
            <CardDescription>YouTube playlist imports across all users</CardDescription>
          </CardHeader>
          <CardContent>
            {!mounted ? (
              <div className="h-64 w-full animate-pulse rounded-lg bg-muted/60" />
            ) : (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={FIXTURE_ADMIN_PLATFORM_SERIES}
                    margin={{ top: 10, right: 12, left: -10, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                    <XAxis
                      dataKey="month"
                      tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--card)",
                        borderColor: "var(--border)",
                        borderRadius: "8px",
                        fontSize: "12px",
                      }}
                    />
                    <Bar
                      dataKey="playlistsImported"
                      name="Playlists Imported"
                      fill="var(--success)"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
