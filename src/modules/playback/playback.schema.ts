import { z } from "zod";

export const updatePlaybackSchema = z.object({
  videoId: z.string().min(1),
  lastPositionSeconds: z.number().int().min(0),
  watchedSecondsDelta: z.number().int().min(0).max(3600).default(0),
  isCompleted: z.boolean().optional(),
  notes: z.string().max(10000).optional(),
});

export type UpdatePlaybackInput = z.infer<typeof updatePlaybackSchema>;
