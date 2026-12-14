"use client";

import * as React from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowRight, Loader2, Mail, ShieldCheck } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { requestOtpSchema, type RequestOtpInput } from "@/modules/auth";

export default function LoginPage() {
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [otpRequestedEmail, setOtpRequestedEmail] = React.useState<string | null>(null);

  const form = useForm({
    resolver: zodResolver(requestOtpSchema),
    defaultValues: {
      email: "",
      purpose: "LOGIN",
    },
  });

  async function onSubmit(values: RequestOtpInput) {
    setServerError(null);
    try {
      const response = await fetch("/api/auth/request-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        setServerError(
          "Email OTP endpoint (/api/auth/request-otp) is not wired yet. Backend authentication has not been bypassed.",
        );
        setOtpRequestedEmail(values.email);
        return;
      }

      setOtpRequestedEmail(values.email);
    } catch {
      setServerError(
        "Unable to reach authentication service. Verify backend OTP endpoints are configured.",
      );
    }
  }

  return (
    <Card className="shadow-sm">
      <CardHeader className="space-y-1.5">
        <div className="flex items-center gap-2 text-xs font-medium text-primary">
          <ShieldCheck className="size-4" />
          Passwordless Authentication
        </div>
        <CardTitle className="text-2xl font-semibold tracking-tight">
          Sign in to LearnTrack
        </CardTitle>
        <CardDescription>
          Enter your email address to receive a one-time 6-digit verification code.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div className="space-y-2">
            <Label htmlFor="login-email">Email address</Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-2.5 left-3 size-4 text-muted-foreground" />
              <Input
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className="pl-9"
                aria-invalid={Boolean(form.formState.errors.email)}
                {...form.register("email")}
              />
            </div>
            {form.formState.errors.email ? (
              <p role="alert" className="text-xs text-destructive">
                {form.formState.errors.email.message}
              </p>
            ) : null}
          </div>

          {serverError ? (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive"
            >
              <AlertCircle className="mt-0.5 size-4 shrink-0" />
              <div className="space-y-1.5">
                <p>{serverError}</p>
                {otpRequestedEmail ? (
                  <Link
                    href={`/verify-otp?email=${encodeURIComponent(otpRequestedEmail)}&mode=login`}
                    className="inline-flex items-center gap-1 font-medium underline underline-offset-4"
                  >
                    Preview 6-digit OTP verification UI <ArrowRight className="size-3" />
                  </Link>
                ) : null}
              </div>
            </div>
          ) : null}

          <Button type="submit" className="w-full gap-2" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" /> Sending verification code...
              </>
            ) : (
              <>
                Request 6-digit OTP <ArrowRight className="size-4" />
              </>
            )}
          </Button>
        </form>

        <div className="flex flex-col gap-2 border-t border-border pt-4 text-center text-xs text-muted-foreground">
          <p>
            New to LearnTrack?{" "}
            <Link href="/register" className="font-medium text-primary hover:underline">
              Create an account
            </Link>
          </p>
          <p>
            Already have a code?{" "}
            <Link href="/verify-otp?mode=login" className="font-medium text-foreground hover:underline">
              Open verification screen
            </Link>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
