"use client";

import * as React from "react";
import { BarChart3, Clock, Flame, TrendingUp } from "lucide-react";
import {
  HabitConsistencyChart,
  MonthlyHoursChart,
  PlaylistCompletionChart,
} from "@/components/analytics/analytics-charts";
import { WeeklyLearningChart } from "@/components/dashboard/weekly-learning-chart";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FixtureBanner } from "@/components/ui/state-panels";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  FIXTURE_HEATMAP_DAYS,
  FIXTURE_MONTHLY_STUDY_DATA,
  FIXTURE_PLAYLISTS,
  FIXTURE_STUDY_HISTORY,
  FIXTURE_WEEKLY_STUDY_DATA,
} from "@/lib/fixtures/learntrack-fixtures";
import { calculateCompletionPercentage } from "@/modules/playlists";
import { cn } from "cn";

export default function AnalyticsPage() {
  const playlistCompletionData = React.useMemo(
    () =>
      FIXTURE_PLAYLISTS.map((pl) => ({
        name: pl.title.length > 22 ? `${pl.title.slice(0, 22)}...` : pl.title,
        completion: calculateCompletionPercentage(
          pl.lectures.filter((l) => l.isCompleted).length,
          pl.lectures.length,
        ),
      })),
    [],
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <FixtureBanner label="Learning analytics, charts, and study history are displaying temporary UI fixtures." />

      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Analytics</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Measure weekly velocity, monthly study volume, playlist completion, and habit consistency.
        </p>
      </div>

      {/* Summary KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "30-Day Study Hours", value: "35.3h", sub: "+14% vs last month", icon: Clock },
          { label: "Weekly Avg / Day", value: "87m", sub: "97% of 90m target", icon: TrendingUp },
          { label: "Habit Consistency", value: "89%", sub: "14-day active streak", icon: Flame },
          { label: "Avg Completion Rate", value: "61%", sub: "Across 4 playlists", icon: BarChart3 },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardDescription>{item.label}</CardDescription>
                <Icon className="size-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold">{item.value}</div>
                <p className="mt-1 text-xs text-success">{item.sub}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Weekly + Monthly Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Weekly Learning Time</CardTitle>
            <CardDescription>Daily minutes logged across the current 7-day cycle</CardDescription>
          </CardHeader>
          <CardContent>
            <WeeklyLearningChart data={FIXTURE_WEEKLY_STUDY_DATA} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Learning Time</CardTitle>
            <CardDescription>Total hours studied across the last 4 weeks</CardDescription>
          </CardHeader>
          <CardContent>
            <MonthlyHoursChart data={FIXTURE_MONTHLY_STUDY_DATA} />
          </CardContent>
        </Card>
      </div>

      {/* Playlist Completion + Habit Consistency */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Playlist Completion</CardTitle>
            <CardDescription>Percentage of lectures completed per playlist</CardDescription>
          </CardHeader>
          <CardContent>
            <PlaylistCompletionChart data={playlistCompletionData} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Habit Consistency</CardTitle>
            <CardDescription>Weekly habit check-in adherence over the past month</CardDescription>
          </CardHeader>
          <CardContent>
            <HabitConsistencyChart />
          </CardContent>
        </Card>
      </div>

      {/* Productivity Heatmap */}
      <Card>
        <CardHeader className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <CardTitle>Productivity Heatmap</CardTitle>
            <CardDescription>84-day rolling study intensity across all sessions</CardDescription>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span>Less</span>
            <span className="size-3 rounded-xs bg-muted" />
            <span className="size-3 rounded-xs bg-emerald-500/25" />
            <span className="size-3 rounded-xs bg-emerald-500/50" />
            <span className="size-3 rounded-xs bg-emerald-500/75" />
            <span className="size-3 rounded-xs bg-emerald-500" />
            <span>More</span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-12 gap-1.5 sm:grid-cols-21">
            {FIXTURE_HEATMAP_DAYS.map((day) => {
              const colorClass =
                day.level === 0
                  ? "bg-muted"
                  : day.level === 1
                    ? "bg-emerald-500/25"
                    : day.level === 2
                      ? "bg-emerald-500/50"
                      : day.level === 3
                        ? "bg-emerald-500/75"
                        : "bg-emerald-500";
              return (
                <div
                  key={day.index}
                  title={`${day.label}: ${day.minutes} mins studied`}
                  aria-label={`${day.label}: ${day.minutes} minutes studied`}
                  className={cn("h-5 rounded-sm transition-transform hover:scale-110", colorClass)}
                />
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Study History Table */}
      <Card>
        <CardHeader>
          <CardTitle>Study History</CardTitle>
          <CardDescription>Recent timed focus and Pomodoro study sessions</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Playlist</TableHead>
                <TableHead>Lecture</TableHead>
                <TableHead>Mode</TableHead>
                <TableHead className="text-right">Duration</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {FIXTURE_STUDY_HISTORY.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {row.date}
                  </TableCell>
                  <TableCell className="font-medium">{row.playlist}</TableCell>
                  <TableCell className="text-muted-foreground">{row.lecture}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-mono text-[11px]">
                      {row.mode}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-mono font-medium">
                    {row.durationMinutes}m
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
