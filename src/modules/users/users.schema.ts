import { z } from "zod";

export const updateProfileSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  dailyStudyGoalMinutes: z.coerce.number().int().min(10).max(720),
  timezone: z.string().trim().min(2).max(64),
  themePreference: z.enum(["LIGHT", "DARK", "SYSTEM"]),
  emailNotifications: z.boolean(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
