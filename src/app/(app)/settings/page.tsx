"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Palette, ShieldCheck, User } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { useTheme, type ThemeMode } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FixtureBanner } from "@/components/ui/state-panels";
import { Switch } from "@/components/ui/switch";
import { FIXTURE_USER_PROFILE } from "@/lib/fixtures/learntrack-fixtures";
import { updateProfileSchema, type UpdateProfileInput } from "@/modules/users";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [saveMessage, setSaveMessage] = React.useState<string | null>(null);

  const form = useForm({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      name: FIXTURE_USER_PROFILE.name,
      dailyStudyGoalMinutes: FIXTURE_USER_PROFILE.dailyStudyGoalMinutes,
      timezone: FIXTURE_USER_PROFILE.timezone,
      themePreference: theme.toUpperCase() as UpdateProfileInput["themePreference"],
      emailNotifications: true,
    },
  });
  const emailNotifications = useWatch({ control: form.control, name: "emailNotifications" });

  async function onSubmit(values: UpdateProfileInput) {
    setSaveMessage(null);
    const mode = values.themePreference.toLowerCase() as ThemeMode;
    setTheme(mode);

    try {
      const response = await fetch("/api/users/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) {
        setSaveMessage(
          "Theme preference saved locally. Profile persistence (/api/users/me) will activate once user APIs are connected.",
        );
      }
    } catch {
      setSaveMessage("Theme preference saved locally; backend profile API is not yet wired.");
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <FixtureBanner label="Account profile fields use temporary UI fixtures; theme switcher persists locally." />

      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Customize your daily study target, appearance theme, and email notification digests.
        </p>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" noValidate>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <User className="size-4 text-primary" /> Profile &amp; Study Targets
            </CardTitle>
            <CardDescription>
              Personal information and daily study commitment used across your dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="settings-name">Full name</Label>
              <Input
                id="settings-name"
                aria-invalid={Boolean(form.formState.errors.name)}
                {...form.register("name")}
              />
              {form.formState.errors.name ? (
                <p role="alert" className="text-xs text-destructive">
                  {form.formState.errors.name.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="settings-email">Email address</Label>
              <Input id="settings-email" value={FIXTURE_USER_PROFILE.email} disabled />
            </div>

            <div className="space-y-2">
              <Label htmlFor="settings-goal">Daily study goal (minutes)</Label>
              <Input
                id="settings-goal"
                type="number"
                min={10}
                max={720}
                {...form.register("dailyStudyGoalMinutes", { valueAsNumber: true })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="settings-timezone">Timezone</Label>
              <Input id="settings-timezone" {...form.register("timezone")} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Palette className="size-4 text-primary" /> Appearance &amp; Notifications
            </CardTitle>
            <CardDescription>
              Switch between crisp light surfaces and deep navy dark mode.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <Label htmlFor="settings-theme">Color Theme</Label>
                <p className="text-xs text-muted-foreground">
                  Persisted immediately in browser storage across reloads.
                </p>
              </div>
              <Select
                value={theme.toUpperCase()}
                onValueChange={(value) => {
                  if (!value) return;
                  const mode = value.toLowerCase() as ThemeMode;
                  setTheme(mode);
                  form.setValue("themePreference", value as UpdateProfileInput["themePreference"]);
                }}
              >
                <SelectTrigger id="settings-theme" className="w-44">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="LIGHT">Light</SelectItem>
                  <SelectItem value="DARK">Dark</SelectItem>
                  <SelectItem value="SYSTEM">System</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-border pt-4">
              <div>
                <Label htmlFor="settings-email-digest">Weekly Consistency Email Digests</Label>
                <p className="text-xs text-muted-foreground">
                  Receive a Sunday summary of completed lectures and habit streaks via Resend.
                </p>
              </div>
              <Switch
                id="settings-email-digest"
                checked={emailNotifications}
                onCheckedChange={(checked) => form.setValue("emailNotifications", checked)}
              />
            </div>
          </CardContent>
        </Card>

        {saveMessage ? (
          <div
            role="status"
            className="flex items-start gap-2 rounded-lg border border-primary/30 bg-primary/5 p-3 text-xs text-foreground"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-primary" />
            <span>{saveMessage}</span>
          </div>
        ) : null}

        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck className="size-4 text-success" />
            Passwordless Email OTP Authentication
          </div>
          <Button type="submit" className="gap-1.5">
            <CheckCircle2 className="size-4" /> Save Preferences
          </Button>
        </div>
      </form>
    </div>
  );
}
