"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Flame,
  Plus,
  Trophy,
} from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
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
import { FIXTURE_HABITS } from "@/lib/fixtures/learntrack-fixtures";
import { createHabitSchema, type CreateHabitInput } from "@/modules/habits";
import { cn } from "cn";

const DECEMBER_DAYS = Array.from({ length: 31 }, (_, idx) => {
  const day = idx + 1;
  const iso = `2026-12-${String(day).padStart(2, "0")}`;
  return { day, iso };
});

export default function HabitsPage() {
  const [habits, setHabits] = React.useState(FIXTURE_HABITS);
  const [selectedHabitId, setSelectedHabitId] = React.useState(FIXTURE_HABITS[0]?.id ?? "");
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [submitNotice, setSubmitNotice] = React.useState<string | null>(null);

  const form = useForm({
    resolver: zodResolver(createHabitSchema),
    defaultValues: {
      title: "",
      description: "",
      targetMinutes: 30,
      frequency: "DAILY",
      color: "#2563EB",
    },
  });
  const frequencyValue = useWatch({ control: form.control, name: "frequency" });

  const selectedHabit = habits.find((h) => h.id === selectedHabitId) ?? habits[0];
  const completedTodayCount = habits.filter((h) => h.completedToday).length;
  const bestStreak = Math.max(...habits.map((h) => h.longestStreak), 0);

  function toggleTodayHabit(habitId: string) {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === habitId
          ? {
              ...habit,
              completedToday: !habit.completedToday,
              currentStreak: habit.completedToday
                ? Math.max(0, habit.currentStreak - 1)
                : habit.currentStreak + 1,
            }
          : habit,
      ),
    );
  }

  async function onCreateHabit(values: CreateHabitInput) {
    setSubmitNotice(null);
    try {
      const response = await fetch("/api/habits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) {
        setSubmitNotice(
          "Habit creation endpoint (/api/habits) is not connected yet. Form validated cleanly without fake persistence.",
        );
        return;
      }
      form.reset();
      setDialogOpen(false);
    } catch {
      setSubmitNotice("Unable to reach /api/habits.");
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <FixtureBanner label="Habits, streaks, and monthly check-in calendars use temporary UI fixtures." />

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Learning Habits</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Track daily study routines, visualize streaks, and stay consistent week after week.
          </p>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger render={<Button size="sm" className="gap-1.5" />}>
            <Plus className="size-4" /> New Habit
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Create Learning Habit</DialogTitle>
              <DialogDescription>
                Define a recurring study habit with a realistic daily time commitment.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={form.handleSubmit(onCreateHabit)} className="space-y-4" noValidate>
              <div className="space-y-2">
                <Label htmlFor="habit-title">Habit title</Label>
                <Input
                  id="habit-title"
                  placeholder="e.g., 30 mins System Design study"
                  aria-invalid={Boolean(form.formState.errors.title)}
                  {...form.register("title")}
                />
                {form.formState.errors.title ? (
                  <p role="alert" className="text-xs text-destructive">
                    {form.formState.errors.title.message}
                  </p>
                ) : null}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="habit-target">Target minutes</Label>
                  <Input
                    id="habit-target"
                    type="number"
                    min={5}
                    max={480}
                    {...form.register("targetMinutes", { valueAsNumber: true })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="habit-frequency">Frequency</Label>
                  <Select
                    value={frequencyValue}
                    onValueChange={(value) => {
                      if (value) {
                        form.setValue("frequency", value as CreateHabitInput["frequency"]);
                      }
                    }}
                  >
                    <SelectTrigger id="habit-frequency" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="DAILY">Daily</SelectItem>
                      <SelectItem value="WEEKDAYS">Weekdays</SelectItem>
                      <SelectItem value="CUSTOM">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="habit-description">Description (optional)</Label>
                <Input
                  id="habit-description"
                  placeholder="What does completing this habit look like?"
                  {...form.register("description")}
                />
              </div>

              {submitNotice ? (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive"
                >
                  <AlertCircle className="mt-0.5 size-4 shrink-0" />
                  <span>{submitNotice}</span>
                </div>
              ) : null}

              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Create Habit</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Habit Overview KPIs */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Completed Today</CardDescription>
            <CheckCircle2 className="size-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">
              {completedTodayCount} / {habits.length}
            </div>
            <Progress
              value={Math.round((completedTodayCount / Math.max(1, habits.length)) * 100)}
              className="mt-2.5 h-2"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Active Top Streak</CardDescription>
            <Flame className="size-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">
              {Math.max(...habits.map((h) => h.currentStreak), 0)} days
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Consecutive check-ins</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>All-Time Best Streak</CardDescription>
            <Trophy className="size-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{bestStreak} days</div>
            <p className="mt-1 text-xs text-success">Morning Deep Study Block</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Grid: Today's Check-ins + Habit Calendar */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-6">
          <CardHeader>
            <CardTitle>Daily Habit Check-ins</CardTitle>
            <CardDescription>
              Check off today&apos;s habits and inspect per-habit streak momentum.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {habits.map((habit) => (
              <div
                key={habit.id}
                onClick={() => setSelectedHabitId(habit.id)}
                className={cn(
                  "cursor-pointer rounded-xl border p-4 transition-colors",
                  selectedHabit?.id === habit.id
                    ? "border-primary/40 bg-primary/5"
                    : "border-border hover:bg-muted/40",
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Checkbox
                      aria-label={`Mark ${habit.title} completed today`}
                      checked={habit.completedToday}
                      onCheckedChange={() => toggleTodayHabit(habit.id)}
                      onClick={(event) => event.stopPropagation()}
                      className="mt-0.5"
                    />
                    <div>
                      <p className="text-sm font-semibold">{habit.title}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{habit.description}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="shrink-0 font-mono text-xs">
                    {habit.currentStreak}d streak
                  </Badge>
                </div>

                {/* Streak Visualization Dots */}
                <div className="mt-3 flex items-center justify-between gap-2 pl-7">
                  <div className="flex items-center gap-1.5">
                    {["M", "T", "W", "T", "F", "S", "S"].map((dayLabel, idx) => {
                      const rate = habit.weeklyRates[idx] ?? 0;
                      return (
                        <div key={idx} className="flex flex-col items-center gap-1">
                          <span
                            className={cn(
                              "size-4 rounded-sm",
                              rate > 0 ? "bg-success" : "bg-muted",
                            )}
                          />
                          <span className="text-[10px] text-muted-foreground">{dayLabel}</span>
                        </div>
                      );
                    })}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    Best: {habit.longestStreak}d
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Habit Calendar */}
        <Card className="lg:col-span-6">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <CalendarDays className="size-4 text-primary" /> Habit Calendar — Dec 2026
              </CardTitle>
              <CardDescription>
                {selectedHabit ? selectedHabit.title : "Select a habit"}
              </CardDescription>
            </div>
            <Badge className="bg-success/15 text-success hover:bg-success/15">
              {selectedHabit?.completedDates.length ?? 0} days logged
            </Badge>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="grid grid-cols-7 gap-2 text-center text-[11px] font-medium text-muted-foreground">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {/* Dec 1, 2026 is a Tuesday -> 1 leading offset cell */}
              <div />
              {DECEMBER_DAYS.map(({ day, iso }) => {
                const completed = selectedHabit?.completedDates.includes(iso) ?? false;
                const isToday = day === 15;
                return (
                  <div
                    key={iso}
                    title={`${iso}: ${completed ? "Completed" : "Not logged"}`}
                    className={cn(
                      "flex h-10 items-center justify-center rounded-lg border font-mono text-xs transition-colors",
                      completed
                        ? "border-success/40 bg-success/15 font-semibold text-success"
                        : "border-border bg-muted/30 text-muted-foreground",
                      isToday && "ring-2 ring-primary",
                    )}
                  >
                    {day}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-3 rounded-xs bg-success/30 border border-success/40" />
                  Completed
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-3 rounded-xs bg-muted border border-border" />
                  Missed / Upcoming
                </span>
              </div>
              <span className="font-mono">Target: {selectedHabit?.targetMinutes ?? 30}m/day</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
