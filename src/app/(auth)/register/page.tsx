"use client";

import * as React from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowRight, Loader2, Mail, Sparkles, User } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const registerFormSchema = z.object({
  name: z.string().trim().min(2, "Full name must be at least 2 characters").max(80),
  email: z.string().trim().email("Please enter a valid email address").toLowerCase(),
});

type RegisterFormValues = z.infer<typeof registerFormSchema>;

export default function RegisterPage() {
  const [serverNotice, setServerNotice] = React.useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = React.useState<string | null>(null);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      name: "",
      email: "",
    },
  });

  async function onSubmit(values: RegisterFormValues) {
    setServerNotice(null);
    try {
      const response = await fetch("/api/auth/request-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, purpose: "REGISTER" }),
      });

      if (!response.ok) {
        setSubmittedEmail(values.email);
        setServerNotice(
          "Registration OTP API (/api/auth/request-otp) is pending backend implementation. No fake account was created.",
        );
        return;
      }

      setSubmittedEmail(values.email);
    } catch {
      setServerNotice("Unable to connect to registration endpoint.");
    }
  }

  return (
    <Card className="shadow-sm">
      <CardHeader className="space-y-1.5">
        <div className="flex items-center gap-2 text-xs font-medium text-primary">
          <Sparkles className="size-4" />
          Start Learning With Structure
        </div>
        <CardTitle className="text-2xl font-semibold tracking-tight">
          Create your LearnTrack account
        </CardTitle>
        <CardDescription>
          Verify your email with a 6-digit code—no password required.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div className="space-y-2">
            <Label htmlFor="register-name">Full name</Label>
            <div className="relative">
              <User className="pointer-events-none absolute top-2.5 left-3 size-4 text-muted-foreground" />
              <Input
                id="register-name"
                type="text"
                autoComplete="name"
                placeholder="Aarav Mehta"
                className="pl-9"
                aria-invalid={Boolean(form.formState.errors.name)}
                {...form.register("name")}
              />
            </div>
            {form.formState.errors.name ? (
              <p role="alert" className="text-xs text-destructive">
                {form.formState.errors.name.message}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="register-email">Work or personal email</Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-2.5 left-3 size-4 text-muted-foreground" />
              <Input
                id="register-email"
                type="email"
                autoComplete="email"
                placeholder="aarav@example.com"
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

          {serverNotice ? (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive"
            >
              <AlertCircle className="mt-0.5 size-4 shrink-0" />
              <div className="space-y-1.5">
                <p>{serverNotice}</p>
                {submittedEmail ? (
                  <Link
                    href={`/verify-otp?email=${encodeURIComponent(submittedEmail)}&mode=register`}
                    className="inline-flex items-center gap-1 font-medium underline underline-offset-4"
                  >
                    Inspect registration OTP verification UI <ArrowRight className="size-3" />
                  </Link>
                ) : null}
              </div>
            </div>
          ) : null}

          <Button type="submit" className="w-full gap-2" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" /> Creating verification challenge...
              </>
            ) : (
              <>
                Continue with Email OTP <ArrowRight className="size-4" />
              </>
            )}
          </Button>
        </form>

        <div className="border-t border-border pt-4 text-center text-xs text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-primary hover:underline">
            Sign in
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
