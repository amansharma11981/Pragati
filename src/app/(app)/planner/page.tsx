"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CalendarClock, CheckCircle2, Clock, Plus, Target } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FixtureBanner } from "@/components/ui/state-panels";
import {
  FIXTURE_PLAYLISTS,
  FIXTURE_STUDY_GOALS,
  FIXTURE_STUDY_TASKS,
} from "@/lib/fixtures/learntrack-fixtures";
import { createStudyGoalSchema, type CreateStudyGoalInput } from "@/modules/study-planning";
import { cn } from "cn";

const WEEK_DAYS = [
  { date: "2026-12-14", label: "Mon 14" },
  { date: "2026-12-15", label: "Tue 15" },
  { date: "2026-12-16", label: "Wed 16" },
  { date: "2026-12-17", label: "Thu 17" },
  { date: "2026-12-18", label: "Fri 18" },
  { date: "2026-12-19", label: "Sat 19" },
  { date: "2026-12-20", label: "Sun 20" },
];

export default function PlannerPage() {
  const [selectedDate, setSelectedDate] = React.useState("2026-12-15");
  const [tasks, setTasks] = React.useState(FIXTURE_STUDY_TASKS);
  const [goalDialogOpen, setGoalDialogOpen] = React.useState(false);
  const [goalNotice, setGoalNotice] = React.useState<string | null>(null);

  const goalForm = useForm({
    resolver: zodResolver(createStudyGoalSchema),
    defaultValues: {
      title: "",
      playlistId: FIXTURE_PLAYLISTS[0]?.id,
      targetMinutesPerDay: 45,
      targetDate: "2026-12-30",
    },
  });
  const linkedPlaylistId = useWatch({ control: goalForm.control, name: "playlistId" });

  function toggleTaskStatus(taskId: string) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? { ...task, status: task.status === "COMPLETED" ? "PENDING" : "COMPLETED" }
          : task,
      ),
    );
  }

  async function onCreateGoal(values: CreateStudyGoalInput) {
    setGoalNotice(null);
    try {
      const response = await fetch("/api/study-planning/goals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) {
        setGoalNotice(
          "Goal creation API (/api/study-planning/goals) is pending backend wiring. Validated with Zod without fake saving.",
        );
        return;
      }
      goalForm.reset();
      setGoalDialogOpen(false);
    } catch {
      setGoalNotice("Unable to reach study planning API.");
    }
  }

  const dayTasks = tasks.filter((t) => t.scheduledDate === selectedDate);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <FixtureBanner label="Study planner calendar, weekly schedule, and goals use temporary UI fixtures." />

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Study Planner</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Schedule weekly study blocks and set target completion dates for your playlists.
          </p>
        </div>

        <Dialog open={goalDialogOpen} onOpenChange={setGoalDialogOpen}>
          <DialogTrigger render={<Button size="sm" className="gap-1.5" />}>
            <Plus className="size-4" /> Create Study Goal
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Create Study Goal</DialogTitle>
              <DialogDescription>
                Pair a playlist with a daily minute commitment and target finish date.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={goalForm.handleSubmit(onCreateGoal)} className="space-y-4" noValidate>
              <div className="space-y-2">
                <Label htmlFor="goal-title">Goal title</Label>
                <Input
                  id="goal-title"
                  placeholder="e.g., Finish Distributed Systems before January"
                  aria-invalid={Boolean(goalForm.formState.errors.title)}
                  {...goalForm.register("title")}
                />
                {goalForm.formState.errors.title ? (
                  <p role="alert" className="text-xs text-destructive">
                    {goalForm.formState.errors.title.message}
                  </p>
                ) : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="goal-playlist">Linked playlist</Label>
                <Select
                  value={linkedPlaylistId ?? ""}
                  onValueChange={(value) => {
                    if (value) goalForm.setValue("playlistId", value);
                  }}
                >
                  <SelectTrigger id="goal-playlist" className="w-full">
                    <SelectValue placeholder="Choose playlist" />
                  </SelectTrigger>
                  <SelectContent>
                    {FIXTURE_PLAYLISTS.map((pl) => (
                      <SelectItem key={pl.id} value={pl.id}>
                        {pl.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="goal-minutes">Minutes / day</Label>
                  <Input
                    id="goal-minutes"
                    type="number"
                    min={10}
                    max={480}
                    {...goalForm.register("targetMinutesPerDay", { valueAsNumber: true })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="goal-date">Target date</Label>
                  <Input id="goal-date" type="date" {...goalForm.register("targetDate")} />
                </div>
              </div>

              {goalNotice ? (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive"
                >
                  <AlertCircle className="mt-0.5 size-4 shrink-0" />
                  <span>{goalNotice}</span>
                </div>
              ) : null}

              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setGoalDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Save Goal</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Study Goals */}
      <div className="grid gap-4 md:grid-cols-2">
        {FIXTURE_STUDY_GOALS.map((goal) => (
          <Card key={goal.id}>
            <CardHeader className="flex flex-row items-start justify-between gap-2 pb-3">
              <div>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Target className="size-4 text-primary" /> {goal.title}
                </CardTitle>
                <CardDescription className="mt-1">{goal.playlistTitle}</CardDescription>
              </div>
              <Badge variant="outline" className="font-mono text-xs">
                {goal.targetMinutesPerDay}m/day
              </Badge>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Target date: {goal.targetDate}</span>
                <span className="font-mono font-semibold text-success">
                  {goal.progressPercent}%
                </span>
              </div>
              <Progress value={goal.progressPercent} className="h-2" />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Study Planner Calendar + Day Inspector */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarClock className="size-4 text-primary" /> Weekly Study Schedule
          </CardTitle>
          <CardDescription>
            Select a day to review or toggle planned study blocks across the week.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
            {WEEK_DAYS.map((day) => {
              const count = tasks.filter((t) => t.scheduledDate === day.date).length;
              const isSelected = selectedDate === day.date;
              return (
                <button
                  key={day.date}
                  type="button"
                  onClick={() => setSelectedDate(day.date)}
                  className={cn(
                    "flex flex-col items-start rounded-xl border p-3 text-left transition-colors",
                    isSelected
                      ? "border-primary bg-primary/10"
                      : "border-border bg-muted/20 hover:bg-muted/50",
                  )}
                >
                  <span className="text-xs font-semibold">{day.label}</span>
                  <span className="mt-1 text-[11px] text-muted-foreground">
                    {count} {count === 1 ? "session" : "sessions"}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-foreground">
              Planned Sessions for {selectedDate}
            </h2>
            {dayTasks.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                No study sessions scheduled for this date. Select Tuesday–Saturday to inspect
                active study blocks.
              </div>
            ) : (
              <div className="grid gap-3 md:grid-cols-2">
                {dayTasks.map((task) => {
                  const done = task.status === "COMPLETED";
                  return (
                    <div
                      key={task.id}
                      className="flex items-start justify-between gap-3 rounded-xl border border-border bg-card p-4"
                    >
                      <div className="space-y-1">
                        <p
                          className={cn(
                            "text-sm font-medium",
                            done && "line-through text-muted-foreground",
                          )}
                        >
                          {task.title}
                        </p>
                        <p className="text-xs text-muted-foreground">{task.playlistTitle}</p>
                        <div className="flex items-center gap-3 pt-1 font-mono text-xs text-muted-foreground">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="size-3" /> {task.startTime}
                          </span>
                          <span>{task.plannedMinutes} mins</span>
                        </div>
                      </div>
                      <Button
                        type="button"
                        variant={done ? "default" : "outline"}
                        size="xs"
                        onClick={() => toggleTaskStatus(task.id)}
                        className={cn(
                          "gap-1 shrink-0",
                          done && "bg-success text-success-foreground hover:bg-success/90",
                        )}
                      >
                        <CheckCircle2 className="size-3" />
                        {done ? "Done" : "Complete"}
                      </Button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
