"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  FileText,
  Info,
  Pause,
  Play,
  RotateCcw,
  Search,
  Timer,
  Tv,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { FIXTURE_PLAYLISTS, type FixtureLecture } from "@/lib/fixtures/learntrack-fixtures";
import { calculateCompletionPercentage, formatTimestampMmSs } from "@/modules/playlists";
import { cn } from "cn";

declare global {
  interface Window {
    YT?: {
      Player: new (
        elementId: string,
        options: {
          videoId: string;
          playerVars?: Record<string, number | string>;
          events?: {
            onReady?: (event: { target: { seekTo: (s: number, allowSeek: boolean) => void } }) => void;
          };
        },
      ) => {
        destroy?: () => void;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

type TimerMode = "POMODORO" | "FOCUS" | "FREE";

const MODE_PRESETS_SECONDS: Record<TimerMode, number> = {
  POMODORO: 25 * 60,
  FOCUS: 45 * 60,
  FREE: 0,
};

export function LearningWorkspace({ playlistId }: { playlistId?: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedVideoId = searchParams.get("video");

  const activePlaylist = React.useMemo(
    () => FIXTURE_PLAYLISTS.find((p) => p.id === playlistId) ?? FIXTURE_PLAYLISTS[0],
    [playlistId],
  );

  const [lecturesState, setLecturesState] = React.useState<FixtureLecture[]>(
    () => activePlaylist?.lectures ?? [],
  );
  const [selectedLectureId, setSelectedLectureId] = React.useState<string>(() => {
    if (!activePlaylist) return "";
    const matched = requestedVideoId
      ? activePlaylist.lectures.find((l) => l.id === requestedVideoId)
      : activePlaylist.lectures.find((l) => !l.isCompleted) ?? activePlaylist.lectures[0];
    return matched?.id ?? "";
  });
  const [lectureFilter, setLectureFilter] = React.useState("");
  const [embedEnabled, setEmbedEnabled] = React.useState(false);

  // Study timer state
  const [timerMode, setTimerMode] = React.useState<TimerMode>("POMODORO");
  const [timerSeconds, setTimerSeconds] = React.useState<number>(MODE_PRESETS_SECONDS.POMODORO);
  const [timerRunning, setTimerRunning] = React.useState(false);

  React.useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setTimerSeconds((prev) => {
        if (timerMode === "FREE") {
          return prev + 1;
        }
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning, timerMode]);

  const currentIndex = lecturesState.findIndex((l) => l.id === selectedLectureId);
  const currentLecture = lecturesState[currentIndex] ?? lecturesState[0];

  // Dynamically load official YouTube IFrame Player API only when explicitly activated
  React.useEffect(() => {
    if (!embedEnabled || !currentLecture) return;

    const mountPlayer = () => {
      if (!window.YT?.Player) return;
      const container = document.getElementById("yt-player-host");
      if (!container) return;
      container.innerHTML = "";
      const inner = document.createElement("div");
      inner.id = "yt-player-instance";
      inner.className = "h-full w-full";
      container.appendChild(inner);

      new window.YT.Player("yt-player-instance", {
        videoId: currentLecture.youtubeVideoId,
        playerVars: {
          rel: 0,
          modestbranding: 1,
          start: currentLecture.lastPositionSeconds,
        },
      });
    };

    if (window.YT?.Player) {
      mountPlayer();
      return;
    }

    const existingScript = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]',
    );
    window.onYouTubeIframeAPIReady = mountPlayer;

    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      document.body.appendChild(script);
    }
  }, [embedEnabled, currentLecture]);

  if (!activePlaylist || !currentLecture) {
    return (
      <Card className="p-8 text-center">
        <p className="text-sm text-muted-foreground">No playlists available to open.</p>
      </Card>
    );
  }

  const completedCount = lecturesState.filter((l) => l.isCompleted).length;
  const completionPct = calculateCompletionPercentage(completedCount, lecturesState.length);

  const filteredLectures = lecturesState.filter((lecture) =>
    !lectureFilter.trim()
      ? true
      : lecture.title.toLowerCase().includes(lectureFilter.trim().toLowerCase()),
  );

  function toggleCompletion(lectureId: string) {
    setLecturesState((prev) =>
      prev.map((lecture) =>
        lecture.id === lectureId ? { ...lecture, isCompleted: !lecture.isCompleted } : lecture,
      ),
    );
  }

  function updateNotes(notes: string) {
    setLecturesState((prev) =>
      prev.map((lecture) =>
        lecture.id === currentLecture?.id ? { ...lecture, notes } : lecture,
      ),
    );
  }

  function insertTimestampIntoNotes() {
    if (!currentLecture) return;
    const stamp = `[${formatTimestampMmSs(currentLecture.lastPositionSeconds)}] `;
    const nextNotes = currentLecture.notes
      ? `${currentLecture.notes}\n${stamp}`
      : stamp;
    updateNotes(nextNotes);
  }

  function goToLecture(index: number) {
    const target = lecturesState[index];
    if (!target) return;
    setSelectedLectureId(target.id);
  }

  function switchTimerMode(mode: TimerMode) {
    setTimerRunning(false);
    setTimerMode(mode);
    setTimerSeconds(MODE_PRESETS_SECONDS[mode]);
  }

  return (
    <div className="mx-auto max-w-[1600px] space-y-4">
      <FixtureBanner label="Learning workspace uses temporary UI fixtures; playback & session persistence will connect to PostgreSQL APIs." />

      {/* Top Workspace Strip */}
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <Select
            value={activePlaylist.id}
            onValueChange={(value) => {
              if (value) router.push(`/learn/${value}`);
            }}
          >
            <SelectTrigger aria-label="Switch active playlist" className="w-64 sm:w-80">
              <SelectValue>{activePlaylist.title}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              {FIXTURE_PLAYLISTS.map((pl) => (
                <SelectItem key={pl.id} value={pl.id}>
                  {pl.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Badge variant="outline" className="font-mono text-xs">
            {completedCount}/{lecturesState.length} ({completionPct}%)
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <Link href={`/playlists/${activePlaylist.id}`}>
            <Button variant="outline" size="sm">
              Playlist Overview
            </Button>
          </Link>
        </div>
      </div>

      {/* Three-Column Responsive Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Column 1: Playlist & Lecture Navigation */}
        <Card className="order-2 flex min-w-0 flex-col lg:order-1 lg:col-span-3">
          <CardHeader className="space-y-3 border-b border-border pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold">Course Outline</CardTitle>
              <span className="font-mono text-xs text-success">{completionPct}%</span>
            </div>
            <Progress value={completionPct} className="h-1.5" />
            <div className="relative">
              <Search className="pointer-events-none absolute top-2.5 left-2.5 size-3.5 text-muted-foreground" />
              <Input
                aria-label="Filter lectures in workspace"
                placeholder="Filter lectures..."
                value={lectureFilter}
                onChange={(event) => setLectureFilter(event.target.value)}
                className="h-8 pl-8 text-xs"
              />
            </div>
          </CardHeader>

          <CardContent className="max-h-[460px] space-y-1.5 overflow-y-auto p-2.5">
            {filteredLectures.map((lecture) => {
              const isActive = lecture.id === currentLecture.id;
              return (
                <button
                  key={lecture.id}
                  type="button"
                  onClick={() => setSelectedLectureId(lecture.id)}
                  className={cn(
                    "flex w-full items-start gap-2.5 rounded-lg border px-2.5 py-2 text-left transition-colors",
                    isActive
                      ? "border-primary/40 bg-primary/10 text-foreground"
                      : "border-transparent hover:bg-muted/60 text-muted-foreground",
                  )}
                >
                  {lecture.isCompleted ? (
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
                  ) : (
                    <Circle className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-xs font-medium text-foreground">
                      {lecture.position}. {lecture.title}
                    </p>
                    <div className="mt-1 flex items-center gap-2 font-mono text-[10px] text-muted-foreground">
                      <span>{formatTimestampMmSs(lecture.durationSeconds)}</span>
                      {lecture.lastPositionSeconds > 0 && !lecture.isCompleted ? (
                        <span className="text-primary">
                          Resume {formatTimestampMmSs(lecture.lastPositionSeconds)}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </button>
              );
            })}
          </CardContent>
        </Card>

        {/* Column 2: Main Video Player + Controls + Study Session Timer */}
        <div className="order-1 min-w-0 space-y-4 lg:order-2 lg:col-span-6">
          <Card className="overflow-hidden">
            {/* Video Player Stage */}
            <div className="relative aspect-video w-full bg-slate-950 text-slate-100">
              {embedEnabled ? (
                <div id="yt-player-host" className="h-full w-full" />
              ) : (
                <div className="flex h-full flex-col justify-between p-5 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge className="bg-primary text-primary-foreground">
                      Lecture {currentLecture.position} of {lecturesState.length}
                    </Badge>
                    <span className="rounded-md bg-slate-900/90 px-2.5 py-1 font-mono text-xs text-slate-200">
                      Resume: {formatTimestampMmSs(currentLecture.lastPositionSeconds)} /{" "}
                      {formatTimestampMmSs(currentLecture.durationSeconds)}
                    </span>
                  </div>

                  <div className="my-auto flex flex-col items-center text-center">
                    <Button
                      type="button"
                      size="lg"
                      onClick={() => setEmbedEnabled(true)}
                      className="mb-3 h-12 gap-2 rounded-full px-6 shadow-lg"
                    >
                      <Tv className="size-4" /> Load Official YouTube Player
                    </Button>
                    <h2 className="max-w-lg text-base font-semibold sm:text-lg">
                      {currentLecture.title}
                    </h2>
                    <p className="mt-1 text-xs text-slate-400">
                      YouTube IFrame Player API loads dynamically on demand to stay ToS-compliant
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{
                          width: `${calculateCompletionPercentage(
                            currentLecture.lastPositionSeconds,
                            currentLecture.durationSeconds,
                          )}%`,
                        }}
                      />
                    </div>
                    <div className="flex justify-between font-mono text-[11px] text-slate-400">
                      <span>{formatTimestampMmSs(currentLecture.lastPositionSeconds)}</span>
                      <span>{formatTimestampMmSs(currentLecture.durationSeconds)}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Playback Controls & Completion Bar */}
            <CardContent className="flex flex-wrap items-center justify-between gap-3 py-4">
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={currentIndex <= 0}
                  onClick={() => goToLecture(currentIndex - 1)}
                  className="gap-1"
                >
                  <ChevronLeft className="size-4" /> Previous
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={currentIndex >= lecturesState.length - 1}
                  onClick={() => goToLecture(currentIndex + 1)}
                  className="gap-1"
                >
                  Next <ChevronRight className="size-4" />
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-border bg-muted/40 px-2.5 py-1 font-mono text-xs text-muted-foreground">
                  Resume: {formatTimestampMmSs(currentLecture.lastPositionSeconds)}
                </span>

                <Button
                  type="button"
                  size="sm"
                  variant={currentLecture.isCompleted ? "default" : "outline"}
                  onClick={() => toggleCompletion(currentLecture.id)}
                  className={cn(
                    "gap-1.5",
                    currentLecture.isCompleted &&
                      "bg-success text-success-foreground hover:bg-success/90",
                  )}
                >
                  <CheckCircle2 className="size-4" />
                  {currentLecture.isCompleted ? "Completed" : "Mark Completed"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Integrated Study Session Timer */}
          <Card>
            <CardHeader className="flex flex-col justify-between gap-3 pb-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2">
                <Timer className="size-4 text-primary" />
                <CardTitle className="text-base">Study Session Timer</CardTitle>
              </div>

              <div className="flex items-center gap-1 rounded-lg border border-border bg-muted/40 p-1">
                {(["POMODORO", "FOCUS", "FREE"] as TimerMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => switchTimerMode(mode)}
                    className={cn(
                      "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                      timerMode === mode
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {mode === "POMODORO" ? "Pomodoro 25m" : mode === "FOCUS" ? "Focus 45m" : "Free"}
                  </button>
                ))}
              </div>
            </CardHeader>

            <CardContent className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-3xl font-bold tracking-tight">
                  {formatTimestampMmSs(timerSeconds)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Linked to: {activePlaylist.title}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  onClick={() => setTimerRunning((prev) => !prev)}
                  className="gap-1.5"
                >
                  {timerRunning ? (
                    <>
                      <Pause className="size-4" /> Pause
                    </>
                  ) : (
                    <>
                      <Play className="size-4" /> Start Timer
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setTimerRunning(false);
                    setTimerSeconds(MODE_PRESETS_SECONDS[timerMode]);
                  }}
                  className="gap-1.5"
                >
                  <RotateCcw className="size-3.5" /> Reset
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Column 3: Notes & Lecture Information */}
        <Card className="order-3 flex min-w-0 flex-col lg:col-span-3">
          <CardHeader className="border-b border-border pb-3">
            <CardTitle className="text-sm font-semibold">Lecture Companion</CardTitle>
          </CardHeader>

          <CardContent className="flex-1 pt-4">
            <Tabs defaultValue="notes" className="gap-4">
              <TabsList className="w-full">
                <TabsTrigger value="notes" className="gap-1.5">
                  <FileText className="size-3.5" /> Notes
                </TabsTrigger>
                <TabsTrigger value="info" className="gap-1.5">
                  <Info className="size-3.5" /> Lecture Info
                </TabsTrigger>
              </TabsList>

              <TabsContent value="notes" className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="lecture-notes-editor" className="text-xs text-muted-foreground">
                    Personal study notes
                  </Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="xs"
                    onClick={insertTimestampIntoNotes}
                  >
                    + {formatTimestampMmSs(currentLecture.lastPositionSeconds)}
                  </Button>
                </div>

                <Textarea
                  id="lecture-notes-editor"
                  rows={12}
                  value={currentLecture.notes}
                  onChange={(event) => updateNotes(event.target.value)}
                  placeholder="Capture key concepts, code snippets, and timestamps while watching..."
                  className="resize-y font-sans text-sm"
                />

                <p className="text-[11px] text-muted-foreground">
                  Edits stay in local component state until playback note sync is connected.
                </p>
              </TabsContent>

              <TabsContent value="info" className="space-y-4 text-sm">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Lecture Title</p>
                  <p className="font-medium text-foreground">{currentLecture.title}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Channel</p>
                  <p className="text-foreground">{activePlaylist.channelTitle}</p>
                </div>
                <div className="grid grid-cols-2 gap-3 rounded-lg border border-border bg-muted/40 p-3">
                  <div>
                    <p className="text-[11px] text-muted-foreground">Duration</p>
                    <p className="mt-0.5 inline-flex items-center gap-1 font-mono text-xs font-medium">
                      <Clock className="size-3" />{" "}
                      {formatTimestampMmSs(currentLecture.durationSeconds)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-muted-foreground">Resume Position</p>
                    <p className="mt-0.5 font-mono text-xs font-medium text-primary">
                      {formatTimestampMmSs(currentLecture.lastPositionSeconds)}
                    </p>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Watched Progress</span>
                    <span className="font-mono font-medium">
                      {calculateCompletionPercentage(
                        currentLecture.watchedSeconds,
                        currentLecture.durationSeconds,
                      )}
                      %
                    </span>
                  </div>
                  <Progress
                    value={calculateCompletionPercentage(
                      currentLecture.watchedSeconds,
                      currentLecture.durationSeconds,
                    )}
                    className="h-2"
                  />
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
