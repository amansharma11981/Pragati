import { z } from "zod";

export const createStudySessionSchema = z.object({
  playlistId: z.string().optional(),
  videoId: z.string().optional(),
  mode: z.enum(["FOCUS", "POMODORO", "FREE"]).default("FOCUS"),
  durationSeconds: z.number().int().min(60).max(43200),
  notes: z.string().max(2000).optional(),
});

export type CreateStudySessionInput = z.infer<typeof createStudySessionSchema>;
