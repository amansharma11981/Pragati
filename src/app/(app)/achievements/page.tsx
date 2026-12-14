"use client";

import * as React from "react";
import { Award, CheckCircle2, Lock, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { FixtureBanner } from "@/components/ui/state-panels";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FIXTURE_ACHIEVEMENTS } from "@/lib/fixtures/learntrack-fixtures";
import { calculateCompletionPercentage } from "@/modules/playlists";

const CATEGORY_LABELS: Record<string, string> = {
  STREAK: "Streaks",
  PLAYLISTS: "Playlists",
  STUDY_TIME: "Study Time",
  HABITS: "Habits",
};

export default function AchievementsPage() {
  const [category, setCategory] = React.useState<string>("ALL");

  const unlockedCount = FIXTURE_ACHIEVEMENTS.filter((a) => a.unlocked).length;
  const filtered = FIXTURE_ACHIEVEMENTS.filter(
    (item) => category === "ALL" || item.category === category,
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <FixtureBanner label="Achievements and milestone unlocks are rendered from temporary UI fixtures." />

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Achievements</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Earn milestones for study consistency, completed playlists, and sustained focus habits.
          </p>
        </div>
        <Badge className="w-fit gap-1.5 bg-success/15 px-3 py-1.5 text-success hover:bg-success/15">
          <Sparkles className="size-3.5" /> {unlockedCount} of {FIXTURE_ACHIEVEMENTS.length}{" "}
          Unlocked
        </Badge>
      </div>

      <Tabs value={category} onValueChange={setCategory}>
        <TabsList>
          <TabsTrigger value="ALL">All</TabsTrigger>
          <TabsTrigger value="STREAK">Streaks</TabsTrigger>
          <TabsTrigger value="PLAYLISTS">Playlists</TabsTrigger>
          <TabsTrigger value="STUDY_TIME">Study Time</TabsTrigger>
          <TabsTrigger value="HABITS">Habits</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((achievement) => {
          const pct = calculateCompletionPercentage(
            achievement.currentValue,
            achievement.targetValue,
          );
          return (
            <Card
              key={achievement.id}
              className={achievement.unlocked ? "border-success/40" : "opacity-90"}
            >
              <CardHeader className="flex flex-row items-start justify-between gap-3 pb-3">
                <div className="flex items-start gap-3">
                  <div
                    className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${
                      achievement.unlocked
                        ? "bg-success/15 text-success"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {achievement.unlocked ? (
                      <Award className="size-5" />
                    ) : (
                      <Lock className="size-4" />
                    )}
                  </div>
                  <div>
                    <CardTitle className="text-base">{achievement.title}</CardTitle>
                    <CardDescription className="mt-1 text-xs">
                      {achievement.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">
                    {CATEGORY_LABELS[achievement.category] ?? achievement.category}
                  </span>
                  {achievement.unlocked ? (
                    <span className="inline-flex items-center gap-1 font-medium text-success">
                      <CheckCircle2 className="size-3.5" /> {achievement.unlockedAt}
                    </span>
                  ) : (
                    <span className="font-mono text-muted-foreground">
                      {achievement.currentValue} / {achievement.targetValue}
                    </span>
                  )}
                </div>
                <Progress value={pct} className="h-1.5" />
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
