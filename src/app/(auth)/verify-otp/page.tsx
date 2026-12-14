"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, KeyRound, Loader2, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function VerifyOtpContent() {
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get("email") ?? "";
  const modeParam = searchParams.get("mode") === "register" ? "register" : "login";

  const [email, setEmail] = React.useState(initialEmail);
  const [digits, setDigits] = React.useState<string[]>(["", "", "", "", "", ""]);
  const [countdown, setCountdown] = React.useState(45);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [resendMessage, setResendMessage] = React.useState<string | null>(null);

  const inputRefs = React.useRef<Array<HTMLInputElement | null>>([]);

  React.useEffect(() => {
    if (countdown <= 0) {
      return;
    }
    const timer = window.setInterval(() => {
      setCountdown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [countdown]);

  function handleDigitChange(index: number, rawValue: string) {
    const cleaned = rawValue.replace(/\D/g, "");
    if (!cleaned) {
      const next = [...digits];
      next[index] = "";
      setDigits(next);
      return;
    }

    if (cleaned.length > 1) {
      const next = [...digits];
      for (let offset = 0; offset < 6 - index && offset < cleaned.length; offset++) {
        next[index + offset] = cleaned[offset] ?? "";
      }
      setDigits(next);
      const focusIdx = Math.min(5, index + cleaned.length);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    const next = [...digits];
    next[index] = cleaned;
    setDigits(next);
    if (index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(index: number, event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  async function handleVerify(event: React.FormEvent) {
    event.preventDefault();
    setErrorMessage(null);
    setResendMessage(null);

    const code = digits.join("");
    if (!email.trim()) {
      setErrorMessage("Please enter the email address associated with this verification code.");
      return;
    }
    if (!/^\d{6}$/.test(code)) {
      setErrorMessage("Please enter all 6 numeric digits of your verification code.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          code,
          purpose: modeParam === "register" ? "REGISTER" : "LOGIN",
        }),
      });

      if (!response.ok) {
        setErrorMessage(
          "OTP verification endpoint (/api/auth/verify-otp) is not yet implemented. Sessions are never mocked client-side.",
        );
      }
    } catch {
      setErrorMessage("Network error while verifying OTP code.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleResend() {
    if (countdown > 0) {
      return;
    }
    setCountdown(45);
    setErrorMessage(null);
    setResendMessage(
      "Resend timer reset. Real email delivery activates once /api/auth/request-otp and Resend are configured.",
    );
  }

  return (
    <Card className="shadow-sm">
      <CardHeader className="space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary">
            <KeyRound className="size-4" /> 6-Digit Verification
          </span>
          <Badge variant="outline">
            {modeParam === "register" ? "Registration Verification" : "Sign-In Verification"}
          </Badge>
        </div>
        <CardTitle className="text-2xl font-semibold tracking-tight">
          Enter verification code
        </CardTitle>
        <CardDescription>
          {modeParam === "register"
            ? "Confirm your email to complete your LearnTrack account registration."
            : "We sent a 6-digit security code to verify your session."}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        <form onSubmit={handleVerify} className="space-y-5" noValidate>
          <div className="space-y-2">
            <Label htmlFor="verify-email">Email address</Label>
            <Input
              id="verify-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="otp-digit-0">Six-digit OTP code</Label>
            <div className="grid grid-cols-6 gap-2">
              {digits.map((digit, index) => (
                <Input
                  key={index}
                  id={`otp-digit-${index}`}
                  ref={(el) => {
                    inputRefs.current[index] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  autoComplete={index === 0 ? "one-time-code" : "off"}
                  maxLength={6}
                  aria-label={`Verification digit ${index + 1}`}
                  value={digit}
                  onChange={(event) => handleDigitChange(index, event.target.value)}
                  onKeyDown={(event) => handleKeyDown(index, event)}
                  className="h-12 text-center font-mono text-lg font-semibold"
                />
              ))}
            </div>
          </div>

          {errorMessage ? (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive"
            >
              <AlertCircle className="mt-0.5 size-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          ) : null}

          {resendMessage ? (
            <div
              role="status"
              className="flex items-start gap-2 rounded-lg border border-success/30 bg-success/10 p-3 text-xs text-success"
            >
              <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
              <span>{resendMessage}</span>
            </div>
          ) : null}

          <Button type="submit" className="w-full gap-2" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" /> Verifying code...
              </>
            ) : (
              "Verify & Continue"
            )}
          </Button>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleResend}
            disabled={countdown > 0}
            className="gap-1.5 px-2"
          >
            <RefreshCw className="size-3.5" />
            {countdown > 0 ? `Resend code in ${countdown}s` : "Resend OTP code"}
          </Button>

          <Link href="/login" className="font-medium text-muted-foreground hover:text-foreground">
            Use another email
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

export default function VerifyOtpPage() {
  return (
    <React.Suspense
      fallback={
        <Card className="p-6">
          <p className="text-sm text-muted-foreground">Loading verification form...</p>
        </Card>
      }
    >
      <VerifyOtpContent />
    </React.Suspense>
  );
}
