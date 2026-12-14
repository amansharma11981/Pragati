import { z } from "zod";

export const analyticsRangeSchema = z.object({
  range: z.enum(["7d", "30d", "90d", "365d"]).default("30d"),
});

export type AnalyticsRangeInput = z.infer<typeof analyticsRangeSchema>;
