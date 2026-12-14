import { z } from "zod";

export const achievementCategorySchema = z.enum([
  "STREAK",
  "STUDY_TIME",
  "PLAYLISTS",
  "HABITS",
]);

export type AchievementCategory = z.infer<typeof achievementCategorySchema>;
