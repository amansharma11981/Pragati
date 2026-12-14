"use client";

import * as React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Clock, Flame, ListVideo, Mail, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { EmptyState, FixtureBanner, LoadingState } from "@/components/ui/state-panels";
import { FIXTURE_ADMIN_USERS, FIXTURE_PLAYLISTS } from "@/lib/fixtures/learntrack-fixtures";
import { calculateCompletionPercentage } from "@/modules/playlists";

function AdminUserDetailContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const user = FIXTURE_ADMIN_USERS.find((item) => item.id === params.id);

  if (!user) {
    return (
      <div className="mx-auto max-w-4xl">
        <EmptyState
          title="User account not found"
          description="No fixture account matches this ID."
          actionLabel="Back to Users"
          onAction={() => router.push("/admin/users")}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <FixtureBanner label="User details and progress metrics are rendered from temporary UI fixtures." />

      <Link
        href="/admin/users"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" /> Back to User Directory
      </Link>

      {/* User Header */}
      <Card>
        <CardHeader className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <CardTitle className="text-2xl">{user.name}</CardTitle>
              <Badge variant={user.role === "ADMIN" ? "default" : "outline"}>{user.role}</Badge>
              <Badge
                className={
                  user.status === "ACTIVE"
                    ? "bg-success/15 text-success hover:bg-success/15"
                    : "bg-destructive/15 text-destructive hover:bg-destructive/15"
                }
              >
                {user.status}
              </Badge>
            </div>
            <CardDescription className="mt-1.5 flex flex-wrap items-center gap-4 text-xs">
              <span className="inline-flex items-center gap-1">
                <Mail className="size-3.5" /> {user.email}
              </span>
              <span className="inline-flex items-center gap-1">
                <Shield className="size-3.5" /> Joined {user.joinedAt}
              </span>
              <span>Last active: {user.lastActiveAt}</span>
            </CardDescription>
          </div>
        </CardHeader>
      </Card>

      {/* User Progress KPIs */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Total Study Hours</CardDescription>
            <Clock className="size-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{user.totalStudyHours}h</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Imported Playlists</CardDescription>
            <ListVideo className="size-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{user.playlistsCount}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Current Habit Streak</CardDescription>
            <Flame className="size-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{user.currentStreak} days</div>
          </CardContent>
        </Card>
      </div>

      {/* User Playlist Progress */}
      <Card>
        <CardHeader>
          <CardTitle>User Playlist Progress</CardTitle>
          <CardDescription>Course completion breakdown across tracked playlists</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {FIXTURE_PLAYLISTS.slice(0, Math.min(user.playlistsCount, FIXTURE_PLAYLISTS.length)).map(
            (pl) => {
              const done = pl.lectures.filter((l) => l.isCompleted).length;
              const pct = calculateCompletionPercentage(done, pl.lectures.length);
              return (
                <div key={pl.id} className="space-y-2 rounded-lg border border-border p-3.5">
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="font-medium">{pl.title}</span>
                    <span className="font-mono text-xs text-success">
                      {done}/{pl.lectures.length} ({pct}%)
                    </span>
                  </div>
                  <Progress value={pct} className="h-2" />
                </div>
              );
            },
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default function AdminUserDetailPage() {
  return (
    <React.Suspense fallback={<LoadingState rows={3} />}>
      <AdminUserDetailContent />
    </React.Suspense>
  );
}
