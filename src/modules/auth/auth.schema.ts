import { z } from "zod";

export const requestOtpSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address").toLowerCase(),
  purpose: z.enum(["LOGIN", "REGISTER"]).default("LOGIN"),
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80).optional(),
});

export const verifyOtpSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address").toLowerCase(),
  code: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Verification code must be 6 digits"),
  purpose: z.enum(["LOGIN", "REGISTER"]).default("LOGIN"),
  name: z.string().trim().min(2).max(80).optional(),
});

export type RequestOtpInput = z.infer<typeof requestOtpSchema>;
export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;
