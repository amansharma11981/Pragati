"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Link2, Loader2, Plus } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { importPlaylistSchema, type ImportPlaylistInput } from "@/modules/playlists";

interface PlaylistImportDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  triggerLabel?: string;
  hideTrigger?: boolean;
}

const CATEGORIES = ["Computer Science", "Web Development", "Architecture", "Design", "General"];

export function PlaylistImportDialog({
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  triggerLabel = "Import Playlist",
  hideTrigger = false,
}: PlaylistImportDialogProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false);
  const open = controlledOpen ?? uncontrolledOpen;
  const setOpen = controlledOnOpenChange ?? setUncontrolledOpen;

  const [submitNotice, setSubmitNotice] = React.useState<string | null>(null);

  const form = useForm({
    resolver: zodResolver(importPlaylistSchema),
    defaultValues: {
      playlistUrlOrId: "",
      category: "Computer Science",
    },
  });
  const categoryValue = useWatch({ control: form.control, name: "category" });

  async function onSubmit(values: ImportPlaylistInput) {
    setSubmitNotice(null);
    try {
      const response = await fetch("/api/playlists/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        setSubmitNotice(
          "YouTube playlist import endpoint (/api/playlists/import) is not connected yet. Validated playlist URL format without saving fake records.",
        );
        return;
      }

      form.reset();
      setOpen(false);
    } catch {
      setSubmitNotice("Unable to reach playlist import API.");
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {!hideTrigger ? (
        <DialogTrigger render={<Button size="sm" className="gap-1.5" />}>
          <Plus className="size-4" />
          {triggerLabel}
        </DialogTrigger>
      ) : null}

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Import YouTube Playlist</DialogTitle>
          <DialogDescription>
            Paste a public YouTube playlist URL or playlist ID. LearnTrack fetches lecture metadata
            server-side using YouTube Data API v3.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div className="space-y-2">
            <Label htmlFor="import-playlist-url">YouTube Playlist URL or ID</Label>
            <div className="relative">
              <Link2 className="pointer-events-none absolute top-2.5 left-3 size-4 text-muted-foreground" />
              <Input
                id="import-playlist-url"
                placeholder="https://www.youtube.com/playlist?list=PL..."
                className="pl-9"
                aria-invalid={Boolean(form.formState.errors.playlistUrlOrId)}
                {...form.register("playlistUrlOrId")}
              />
            </div>
            {form.formState.errors.playlistUrlOrId ? (
              <p role="alert" className="text-xs text-destructive">
                {form.formState.errors.playlistUrlOrId.message}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="import-playlist-category">Category</Label>
            <Select
              value={categoryValue}
              onValueChange={(value) => {
                if (value) {
                  form.setValue("category", value, { shouldValidate: true });
                }
              }}
            >
              <SelectTrigger id="import-playlist-category" className="w-full">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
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
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={form.formState.isSubmitting} className="gap-1.5">
              {form.formState.isSubmitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> Importing...
                </>
              ) : (
                "Import Playlist"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
