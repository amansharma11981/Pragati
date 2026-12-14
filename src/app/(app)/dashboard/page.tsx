"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookCheck,
  CalendarClock,
  CheckCircle2,
  Clock,
  Flame,
  ListVideo,
  Play,
  Target,
} from "lucide-react";
import { WeeklyLearningChart } from "@/components/dashboard/weekly-learning-chart";
import { PlaylistImportDialog } from "@/components/playlists/playlist-import-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { FixtureBanner } from "@/components/ui/state-panels";
import {
  FIXTURE_HABITS,
  FIXTURE_PLAYLISTS,
  FIXTURE_RECENT_ACTIVITY,
  FIXTURE_STUDY_TASKS,
  FIXTURE_USER_PROFILE,
  FIXTURE_WEEKLY_STUDY_DATA,
} from "@/lib/fixtures/learntrack-fixtures";
import { calculateCompletionPercentage, formatTimestampMmSs } from "@/modules/playlists";

export default function DashboardPage() {
  const [tasks, setTasks] = React.useState(FIXTURE_STUDY_TASKS.slice(0, 4));

  const activePlaylists = FIXTURE_PLAYLISTS.filter((pl) => pl.status === "ACTIVE");
  const dailyTargetPercent = Math.min(
    100,
    Math.round(
      (FIXTURE_USER_PROFILE.todayStudyMinutes / FIXTURE_USER_PROFILE.dailyStudyGoalMinutes) * 100,
    ),
  );

  function toggleTaskPreview(taskId: string) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? {
              ...task,
              status: task.status === "COMPLETED" ? "PENDING" : "COMPLETED",
            }
          : task,
      ),
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <FixtureBanner label="Dashboard metrics and activity are displaying sample UI fixtures." />

      {/* Welcome Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Welcome back, {FIXTURE_USER_PROFILE.name}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Learn with purpose. Track every step. You are 26 minutes away from today&apos;s target.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <PlaylistImportDialog />
          <Link href="/learn/pl-distributed-systems">
            <Button variant="outline" size="sm" className="gap-1.5">
              <Play className="size-3.5 text-primary" />
              Continue Learning
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Today&apos;s Study Time</CardDescription>
            <Clock className="size-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{FIXTURE_USER_PROFILE.todayStudyMinutes}m</div>
            <p className="mt-1 text-xs text-muted-foreground">
              +18m compared to yesterday
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Completed Lectures</CardDescription>
            <BookCheck className="size-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">
              {FIXTURE_USER_PROFILE.completedLecturesTotal}
            </div>
            <p className="mt-1 text-xs text-success">+6 lectures completed this week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Active Playlists</CardDescription>
            <ListVideo className="size-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{activePlaylists.length}</div>
            <p className="mt-1 text-xs text-muted-foreground">
              {FIXTURE_PLAYLISTS.length} total imported playlists
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Daily Study Target</CardDescription>
            <Target className="size-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-semibold">{dailyTargetPercent}%</span>
              <span className="font-mono text-xs text-muted-foreground">
                {FIXTURE_USER_PROFILE.todayStudyMinutes}/{FIXTURE_USER_PROFILE.dailyStudyGoalMinutes}m
              </span>
            </div>
            <Progress value={dailyTargetPercent} className="mt-2.5 h-2" />
          </CardContent>
        </Card>
      </div>

      {/* Main Analytics + Habit Streak Row */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-8">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Weekly Learning Time</CardTitle>
              <CardDescription>
                Minutes studied per day vs your 90m daily goal (dashed green line)
              </CardDescription>
            </div>
            <Link href="/analytics">
              <Button variant="ghost" size="sm" className="gap-1 text-xs">
                Full Analytics <ArrowRight className="size-3.5" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <WeeklyLearningChart data={FIXTURE_WEEKLY_STUDY_DATA} />
          </CardContent>
        </Card>

        <Card className="lg:col-span-4">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Flame className="size-4 text-success" /> Habit Streak
              </CardTitle>
              <CardDescription>Consistency across active daily habits</CardDescription>
            </div>
            <Badge className="bg-success/15 text-success hover:bg-success/15">
              {FIXTURE_USER_PROFILE.habitStreakDays} Days
            </Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            {FIXTURE_HABITS.map((habit) => (
              <div
                key={habit.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-border p-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{habit.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {habit.currentStreak}d streak · {habit.targetMinutes}m target
                  </p>
                </div>
                <Badge variant={habit.completedToday ? "default" : "outline"}>
                  {habit.completedToday ? "Done" : "Pending"}
                </Badge>
              </div>
            ))}
            <Link href="/habits" className="block">
              <Button variant="outline" size="sm" className="w-full">
                Open Habit Tracker
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Continue Learning + Upcoming Tasks + Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Continue Learning</CardTitle>
              <CardDescription>Pick up from your saved lecture timestamps</CardDescription>
            </div>
            <Link href="/playlists">
              <Button variant="ghost" size="sm" className="text-xs">
                All Playlists
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-3.5">
            {activePlaylists.slice(0, 3).map((playlist) => {
              const completedCount = playlist.lectures.filter((l) => l.isCompleted).length;
              const pct = calculateCompletionPercentage(completedCount, playlist.lectures.length);
              const nextLecture =
                playlist.lectures.find((l) => !l.isCompleted) ?? playlist.lectures[0];

              return (
                <div
                  key={playlist.id}
                  className="rounded-xl border border-border bg-muted/30 p-3.5 transition-colors hover:border-primary/40"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link
                        href={`/playlists/${playlist.id}`}
                        className="line-clamp-1 text-sm font-semibold hover:underline"
                      >
                        {playlist.title}
                      </Link>
                      <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                        {nextLecture ? nextLecture.title : playlist.channelTitle}
                      </p>
                    </div>
                    <Badge variant="outline" className="shrink-0 font-mono text-[11px]">
                      {pct}%
                    </Badge>
                  </div>
                  <Progress value={pct} className="mt-2.5 h-1.5" />
                  <div className="mt-3 flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-muted-foreground">
                      {nextLecture && nextLecture.lastPositionSeconds > 0
                        ? `Resume at ${formatTimestampMmSs(nextLecture.lastPositionSeconds)}`
                        : `${completedCount}/${playlist.lectures.length} lectures`}
                    </span>
                    <Link
                      href={`/learn/${playlist.id}${
                        nextLecture ? `?video=${nextLecture.id}` : ""
                      }`}
                    >
                      <Button size="xs" className="gap-1">
                        <Play className="size-3" /> Resume
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card className="lg:col-span-4">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <CalendarClock className="size-4 text-primary" /> Upcoming Study Tasks
              </CardTitle>
              <CardDescription>Scheduled blocks for this week</CardDescription>
            </div>
            <Link href="/planner">
              <Button variant="ghost" size="sm" className="text-xs">
                Planner
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {tasks.map((task) => {
              const done = task.status === "COMPLETED";
              return (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => toggleTaskPreview(task.id)}
                  className="flex w-full items-start gap-3 rounded-lg border border-border p-3 text-left transition-colors hover:bg-muted/50"
                >
                  <CheckCircle2
                    className={`mt-0.5 size-4 shrink-0 ${
                      done ? "text-success" : "text-muted-foreground"
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-sm font-medium ${
                        done ? "line-through text-muted-foreground" : "text-foreground"
                      }`}
                    >
                      {task.title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {task.dayLabel} at {task.startTime} · {task.plannedMinutes}m
                    </p>
                  </div>
                </button>
              );
            })}
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest playback &amp; habit events</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {FIXTURE_RECENT_ACTIVITY.map((item) => (
              <div key={item.id} className="space-y-1 border-l-2 border-primary/40 pl-3">
                <p className="text-xs font-medium text-foreground">{item.action}</p>
                <p className="text-xs text-muted-foreground line-clamp-1">{item.subject}</p>
                <p className="text-[11px] text-muted-foreground">{item.timeAgo}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
