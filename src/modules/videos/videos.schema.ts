import { z } from "zod";

export const videoSummarySchema = z.object({
  id: z.string(),
  playlistId: z.string(),
  youtubeVideoId: z.string(),
  title: z.string(),
  position: z.number().int().nonnegative(),
  durationSeconds: z.number().int().nonnegative(),
});

export type VideoSummary = z.infer<typeof videoSummarySchema>;
