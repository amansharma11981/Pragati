import { z } from "zod";

export const updateUserStatusSchema = z.object({
  userId: z.string().min(1),
  status: z.enum(["ACTIVE", "SUSPENDED"]),
  role: z.enum(["USER", "ADMIN"]).optional(),
});

export const updatePlatformSettingSchema = z.object({
  key: z.string().trim().min(1).max(80),
  value: z.unknown(),
});

export type UpdateUserStatusInput = z.infer<typeof updateUserStatusSchema>;
export type UpdatePlatformSettingInput = z.infer<typeof updatePlatformSettingSchema>;
