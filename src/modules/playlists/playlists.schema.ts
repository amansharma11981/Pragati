import { z } from "zod";

export const importPlaylistSchema = z.object({
  playlistUrlOrId: z
    .string()
    .trim()
    .min(10, "Please enter a valid YouTube playlist URL or ID")
    .max(500),
  category: z.string().trim().min(1).max(40).default("General"),
});

export const playlistFilterSchema = z.object({
  search: z.string().trim().max(120).optional(),
  status: z.enum(["ALL", "ACTIVE", "COMPLETED", "ARCHIVED"]).default("ALL"),
  category: z.string().trim().max(40).optional(),
  sortBy: z.enum(["recent", "progress", "title", "duration"]).default("recent"),
});

export type ImportPlaylistInput = z.infer<typeof importPlaylistSchema>;
export type PlaylistFilterInput = z.infer<typeof playlistFilterSchema>;
