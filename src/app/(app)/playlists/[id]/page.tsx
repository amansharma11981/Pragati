"use client";

import * as React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Clock,
  ListVideo,
  Play,
  Search,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { EmptyState, FixtureBanner, LoadingState } from "@/components/ui/state-panels";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FIXTURE_PLAYLISTS } from "@/lib/fixtures/learntrack-fixtures";
import {
  calculateCompletionPercentage,
  formatDurationCompact,
  formatTimestampMmSs,
} from "@/modules/playlists";

function PlaylistDetailContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [lectureSearch, setLectureSearch] = React.useState("");
  const [completionTab, setCompletionTab] = React.useState<"ALL" | "COMPLETED" | "REMAINING">(
    "ALL",
  );

  const playlist = FIXTURE_PLAYLISTS.find((item) => item.id === params.id);

  if (!playlist) {
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <EmptyState
          title="Playlist not found"
          description="This playlist ID does not exist in the current fixture set."
          actionLabel="Back to Playlists"
          onAction={() => router.push("/playlists")}
        />
      </div>
    );
  }

  const completedCount = playlist.lectures.filter((l) => l.isCompleted).length;
  const pct = calculateCompletionPercentage(completedCount, playlist.lectures.length);
  const resumeLecture = playlist.lectures.find((l) => !l.isCompleted) ?? playlist.lectures[0];

  const filteredLectures = playlist.lectures.filter((lecture) => {
    if (completionTab === "COMPLETED" && !lecture.isCompleted) {
      return false;
    }
    if (completionTab === "REMAINING" && lecture.isCompleted) {
      return false;
    }
    if (lectureSearch.trim()) {
      return lecture.title.toLowerCase().includes(lectureSearch.trim().toLowerCase());
    }
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <FixtureBanner label="Playlist detail and lecture table use temporary UI fixtures." />

      <div>
        <Link
          href="/playlists"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" /> Back to Playlists
        </Link>
      </div>

      {/* Playlist Summary Header */}
      <Card>
        <CardHeader className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline">{playlist.category}</Badge>
              <Badge className="bg-primary/10 text-primary hover:bg-primary/10">
                {playlist.status}
              </Badge>
            </div>
            <CardTitle className="text-2xl font-semibold tracking-tight">
              {playlist.title}
            </CardTitle>
            <CardDescription className="max-w-3xl text-sm">
              {playlist.description}
            </CardDescription>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-muted-foreground">
              <span>Channel: {playlist.channelTitle}</span>
              <span className="inline-flex items-center gap-1">
                <ListVideo className="size-3.5" /> {playlist.lectures.length} lectures
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3.5" />{" "}
                {formatDurationCompact(playlist.totalDurationSeconds)}
              </span>
            </div>
          </div>

          <div className="flex flex-col items-stretch gap-2 sm:flex-row lg:flex-col">
            <Link
              href={`/learn/${playlist.id}${
                resumeLecture ? `?video=${resumeLecture.id}` : ""
              }`}
            >
              <Button className="w-full gap-2">
                <Play className="size-4" />
                {resumeLecture && resumeLecture.lastPositionSeconds > 0
                  ? `Resume Lecture ${resumeLecture.position}`
                  : "Start Playlist"}
              </Button>
            </Link>
          </div>
        </CardHeader>

        <CardContent className="border-t border-border pt-4">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-medium">
              Overall Progress ({completedCount} / {playlist.lectures.length} lectures)
            </span>
            <span className="font-mono font-semibold text-success">{pct}%</span>
          </div>
          <Progress value={pct} className="h-2.5" />
        </CardContent>
      </Card>

      {/* Lecture Table */}
      <Card>
        <CardHeader className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <CardTitle className="text-lg">Lecture Curriculum</CardTitle>
            <CardDescription>
              Select any lecture to open it directly in the three-column learning workspace.
            </CardDescription>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-56">
              <Search className="pointer-events-none absolute top-2.5 left-3 size-4 text-muted-foreground" />
              <Input
                aria-label="Filter lectures"
                placeholder="Search lectures..."
                value={lectureSearch}
                onChange={(event) => setLectureSearch(event.target.value)}
                className="pl-9"
              />
            </div>

            <Tabs
              value={completionTab}
              onValueChange={(value) =>
                setCompletionTab(value as "ALL" | "COMPLETED" | "REMAINING")
              }
            >
              <TabsList>
                <TabsTrigger value="ALL">All</TabsTrigger>
                <TabsTrigger value="REMAINING">Remaining</TabsTrigger>
                <TabsTrigger value="COMPLETED">Completed</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardHeader>

        <CardContent>
          {filteredLectures.length === 0 ? (
            <EmptyState
              title="No matching lectures"
              description="Adjust your lecture search or completion tab filter."
              actionLabel="Show all lectures"
              onAction={() => {
                setLectureSearch("");
                setCompletionTab("ALL");
              }}
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-10">#</TableHead>
                  <TableHead>Lecture Title</TableHead>
                  <TableHead className="w-20">Duration</TableHead>
                  <TableHead className="hidden w-24 sm:table-cell">Resume</TableHead>
                  <TableHead className="w-28">Status</TableHead>
                  <TableHead className="w-24 text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLectures.map((lecture) => (
                  <TableRow key={lecture.id}>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {String(lecture.position).padStart(2, "0")}
                    </TableCell>
                    <TableCell className="min-w-44 whitespace-normal font-medium">
                      {lecture.title}
                    </TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {formatTimestampMmSs(lecture.durationSeconds)}
                    </TableCell>
                    <TableCell className="hidden font-mono text-xs text-muted-foreground sm:table-cell">
                      {lecture.lastPositionSeconds > 0
                        ? formatTimestampMmSs(lecture.lastPositionSeconds)
                        : "—"}
                    </TableCell>
                    <TableCell>
                      {lecture.isCompleted ? (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
                          <CheckCircle2 className="size-3.5 shrink-0" /> Completed
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <Circle className="size-3.5 shrink-0" /> In Queue
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <Link href={`/learn/${playlist.id}?video=${lecture.id}`}>
                        <Button variant="outline" size="xs" className="gap-1">
                          <Play className="size-3" /> Watch
                        </Button>
                      </Link>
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

export default function PlaylistDetailPage() {
  return (
    <React.Suspense fallback={<LoadingState rows={3} />}>
      <PlaylistDetailContent />
    </React.Suspense>
  );
}
