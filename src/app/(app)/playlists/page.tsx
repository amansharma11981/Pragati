"use client";

import * as React from "react";
import Link from "next/link";
import { Clock, ListVideo, Play, Search, SlidersHorizontal } from "lucide-react";
import { PlaylistImportDialog } from "@/components/playlists/playlist-import-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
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
import { EmptyState, FixtureBanner } from "@/components/ui/state-panels";
import { FIXTURE_PLAYLISTS } from "@/lib/fixtures/learntrack-fixtures";
import { calculateCompletionPercentage, formatDurationCompact } from "@/modules/playlists";

export default function PlaylistsPage() {
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<string>("ALL");
  const [categoryFilter, setCategoryFilter] = React.useState<string>("ALL");
  const [sortBy, setSortBy] = React.useState<string>("recent");

  const categories = React.useMemo(
    () => ["ALL", ...Array.from(new Set(FIXTURE_PLAYLISTS.map((pl) => pl.category)))],
    [],
  );

  const filteredPlaylists = React.useMemo(() => {
    const query = search.trim().toLowerCase();

    const items = FIXTURE_PLAYLISTS.filter((playlist) => {
      if (statusFilter !== "ALL" && playlist.status !== statusFilter) {
        return false;
      }
      if (categoryFilter !== "ALL" && playlist.category !== categoryFilter) {
        return false;
      }
      if (query) {
        const matches =
          playlist.title.toLowerCase().includes(query) ||
          playlist.channelTitle.toLowerCase().includes(query) ||
          playlist.category.toLowerCase().includes(query);
        if (!matches) {
          return false;
        }
      }
      return true;
    });

    return [...items].sort((a, b) => {
      if (sortBy === "title") {
        return a.title.localeCompare(b.title);
      }
      if (sortBy === "duration") {
        return b.totalDurationSeconds - a.totalDurationSeconds;
      }
      if (sortBy === "progress") {
        const pctA = calculateCompletionPercentage(
          a.lectures.filter((l) => l.isCompleted).length,
          a.lectures.length,
        );
        const pctB = calculateCompletionPercentage(
          b.lectures.filter((l) => l.isCompleted).length,
          b.lectures.length,
        );
        return pctB - pctA;
      }
      return 0;
    });
  }, [search, statusFilter, categoryFilter, sortBy]);

  function resetFilters() {
    setSearch("");
    setStatusFilter("ALL");
    setCategoryFilter("ALL");
    setSortBy("recent");
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <FixtureBanner label="Playlist library is rendered from temporary UI fixtures." />

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Playlists</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage your imported YouTube learning journeys, filter by progress, and jump back in.
          </p>
        </div>
        <PlaylistImportDialog />
      </div>

      {/* Filters & Sorting Bar */}
      <Card>
        <CardContent className="grid gap-3 py-4 sm:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-1.5 lg:col-span-5">
            <Label htmlFor="playlist-search" className="text-xs text-muted-foreground">
              Search playlists
            </Label>
            <div className="relative">
              <Search className="pointer-events-none absolute top-2.5 left-3 size-4 text-muted-foreground" />
              <Input
                id="playlist-search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Filter by title, channel, or topic..."
                className="pl-9"
              />
            </div>
          </div>

          <div className="space-y-1.5 lg:col-span-2">
            <Label htmlFor="playlist-status-filter" className="text-xs text-muted-foreground">
              Status
            </Label>
            <Select
              value={statusFilter}
              onValueChange={(value) => {
                if (value) setStatusFilter(value);
              }}
            >
              <SelectTrigger id="playlist-status-filter" className="w-full">
                <SelectValue>
                  {statusFilter === "ALL"
                    ? "All statuses"
                    : statusFilter === "ACTIVE"
                      ? "Active"
                      : statusFilter === "COMPLETED"
                        ? "Completed"
                        : "Archived"}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All statuses</SelectItem>
                <SelectItem value="ACTIVE">Active</SelectItem>
                <SelectItem value="COMPLETED">Completed</SelectItem>
                <SelectItem value="ARCHIVED">Archived</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5 lg:col-span-3">
            <Label htmlFor="playlist-category-filter" className="text-xs text-muted-foreground">
              Category
            </Label>
            <Select
              value={categoryFilter}
              onValueChange={(value) => {
                if (value) setCategoryFilter(value);
              }}
            >
              <SelectTrigger id="playlist-category-filter" className="w-full">
                <SelectValue>
                  {categoryFilter === "ALL" ? "All categories" : categoryFilter}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat === "ALL" ? "All categories" : cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5 lg:col-span-2">
            <Label htmlFor="playlist-sort" className="text-xs text-muted-foreground">
              Sort by
            </Label>
            <Select
              value={sortBy}
              onValueChange={(value) => {
                if (value) setSortBy(value);
              }}
            >
              <SelectTrigger id="playlist-sort" className="w-full">
                <SlidersHorizontal className="mr-1.5 size-3.5 text-muted-foreground" />
                <SelectValue>
                  {sortBy === "recent"
                    ? "Recent activity"
                    : sortBy === "progress"
                      ? "Completion %"
                      : sortBy === "duration"
                        ? "Longest duration"
                        : "Title (A–Z)"}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Recent activity</SelectItem>
                <SelectItem value="progress">Completion %</SelectItem>
                <SelectItem value="duration">Longest duration</SelectItem>
                <SelectItem value="title">Title (A–Z)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Playlist Library Grid */}
      {filteredPlaylists.length === 0 ? (
        <EmptyState
          title="No playlists match your filters"
          description="Try clearing your search terms or import a new YouTube playlist to start a learning journey."
          actionLabel="Reset filters"
          onAction={resetFilters}
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filteredPlaylists.map((playlist) => {
            const completedCount = playlist.lectures.filter((l) => l.isCompleted).length;
            const pct = calculateCompletionPercentage(completedCount, playlist.lectures.length);

            return (
              <Card key={playlist.id} className="flex flex-col justify-between">
                <CardHeader className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline">{playlist.category}</Badge>
                    <Badge
                      className={
                        playlist.status === "COMPLETED"
                          ? "bg-success/15 text-success hover:bg-success/15"
                          : "bg-primary/10 text-primary hover:bg-primary/10"
                      }
                    >
                      {playlist.status}
                    </Badge>
                  </div>
                  <div>
                    <CardTitle className="text-lg leading-snug">
                      <Link href={`/playlists/${playlist.id}`} className="hover:underline">
                        {playlist.title}
                      </Link>
                    </CardTitle>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {playlist.channelTitle} · Updated {playlist.lastActivityLabel}
                    </p>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="line-clamp-2 text-sm text-muted-foreground">
                    {playlist.description}
                  </p>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-foreground">
                        {completedCount} of {playlist.lectures.length} lectures completed
                      </span>
                      <span className="font-mono font-semibold text-success">{pct}%</span>
                    </div>
                    <Progress value={pct} className="h-2" />
                  </div>

                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <ListVideo className="size-3.5" /> {playlist.lectures.length} lectures
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="size-3.5" />{" "}
                      {formatDurationCompact(playlist.totalDurationSeconds)}
                    </span>
                  </div>
                </CardContent>

                <CardFooter className="flex items-center justify-between gap-2 border-t border-border pt-4">
                  <Link href={`/playlists/${playlist.id}`}>
                    <Button variant="outline" size="sm">
                      View Lectures
                    </Button>
                  </Link>
                  <Link href={`/learn/${playlist.id}`}>
                    <Button size="sm" className="gap-1.5">
                      <Play className="size-3.5" /> Open Workspace
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
