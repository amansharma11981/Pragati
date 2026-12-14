import { z } from "zod";

export const createStudyGoalSchema = z.object({
  title: z.string().trim().min(2, "Goal title must be at least 2 characters").max(100),
  playlistId: z.string().optional(),
  targetMinutesPerDay: z.coerce.number().int().min(10).max(480),
  targetDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

export const createStudyTaskSchema = z.object({
  title: z.string().trim().min(2).max(120),
  playlistId: z.string().optional(),
  goalId: z.string().optional(),
  scheduledDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  startTime: z.string().regex(/^\d{2}:\d{2}$/).optional(),
  plannedMinutes: z.coerce.number().int().min(10).max(480),
  notes: z.string().max(500).optional(),
});

export type CreateStudyGoalInput = z.infer<typeof createStudyGoalSchema>;
export type CreateStudyTaskInput = z.infer<typeof createStudyTaskSchema>;
