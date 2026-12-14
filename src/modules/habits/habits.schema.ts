import { z } from "zod";

export const createHabitSchema = z.object({
  title: z.string().trim().min(2, "Habit title must be at least 2 characters").max(80),
  description: z.string().trim().max(240).optional(),
  targetMinutes: z.coerce.number().int().min(5).max(480),
  frequency: z.enum(["DAILY", "WEEKDAYS", "CUSTOM"]).default("DAILY"),
  color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/)
    .default("#2563EB"),
});

export const toggleHabitLogSchema = z.object({
  habitId: z.string().min(1),
  logDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  completed: z.boolean(),
  minutesLogged: z.number().int().min(0).max(720).default(0),
});

export type CreateHabitInput = z.infer<typeof createHabitSchema>;
export type ToggleHabitLogInput = z.infer<typeof toggleHabitLogSchema>;
