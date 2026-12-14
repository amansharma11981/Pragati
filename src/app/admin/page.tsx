"use client";

import Link from "next/link";
import { Activity, ArrowRight, FileSearch, ListVideo, ShieldCheck, Users } from "lucide-react";
import { MonthlyHoursChart } from "@/components/analytics/analytics-charts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FixtureBanner } from "@/components/ui/state-panels";
import {
  FIXTURE_ADMIN_AUDIT_LOGS,
  FIXTURE_ADMIN_PLATFORM_SERIES,
  FIXTURE_ADMIN_USERS,
} from "@/lib/fixtures/learntrack-fixtures";

export default function AdminOverviewPage() {
  const chartData = FIXTURE_ADMIN_PLATFORM_SERIES.map((item) => ({
    week: item.month,
    hours: item.studyHours,
    sessions: item.activeUsers,
  }));

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <FixtureBanner label="Admin console metrics, users, and audit logs use temporary UI fixtures." />

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Platform Overview
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Monitor SaaS learner growth, YouTube API quota health, and administrative audit events.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/admin/users">
            <Button size="sm" className="gap-1.5">
              Manage Users <ArrowRight className="size-3.5" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Platform KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Registered Users", value: "1,580", sub: "+290 in December", icon: Users },
          { label: "Monthly Study Hours", value: "7,420h", sub: "+20% MoM", icon: Activity },
          { label: "Imported Playlists", value: "2,480", sub: "98.9% sync health", icon: ListVideo },
          { label: "YouTube Quota Used", value: "3,420 / 10k", sub: "Daily cap healthy", icon: ShieldCheck },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardDescription>{kpi.label}</CardDescription>
                <Icon className="size-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold">{kpi.value}</div>
                <p className="mt-1 text-xs text-success">{kpi.sub}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Platform Study Volume</CardTitle>
              <CardDescription>Total tracked study hours across all accounts</CardDescription>
            </div>
            <Link href="/admin/analytics">
              <Button variant="ghost" size="sm" className="text-xs">
                Detailed Analytics
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <MonthlyHoursChart data={chartData} />
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <FileSearch className="size-4 text-primary" /> Recent Audit Events
              </CardTitle>
              <CardDescription>Latest security &amp; configuration actions</CardDescription>
            </div>
            <Link href="/admin/audit-logs">
              <Button variant="ghost" size="sm" className="text-xs">
                View All
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {FIXTURE_ADMIN_AUDIT_LOGS.map((log) => (
              <div key={log.id} className="rounded-lg border border-border p-3 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="font-mono text-[10px]">
                    {log.action}
                  </Badge>
                  <span className="text-muted-foreground">{log.createdAt}</span>
                </div>
                <p className="text-foreground">{log.summary}</p>
                <p className="text-muted-foreground">Actor: {log.actorEmail}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick User Roster Preview */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Accounts</CardTitle>
            <CardDescription>Inspect individual learner progress and account status</CardDescription>
          </div>
          <Link href="/admin/users">
            <Button variant="outline" size="sm">
              Open User Directory
            </Button>
          </Link>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FIXTURE_ADMIN_USERS.slice(0, 3).map((user) => (
            <Link
              key={user.id}
              href={`/admin/users/${user.id}`}
              className="rounded-xl border border-border p-4 transition-colors hover:border-primary/40"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-sm">{user.name}</span>
                <Badge variant={user.role === "ADMIN" ? "default" : "outline"}>{user.role}</Badge>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{user.email}</p>
              <p className="mt-2 font-mono text-xs text-success">
                {user.totalStudyHours}h studied · {user.currentStreak}d streak
              </p>
            </Link>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
