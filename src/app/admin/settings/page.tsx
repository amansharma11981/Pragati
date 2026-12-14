"use client";

import * as React from "react";
import { AlertCircle, CheckCircle2, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FixtureBanner } from "@/components/ui/state-panels";
import { Switch } from "@/components/ui/switch";

export default function AdminSettingsPage() {
  const [dailyQuotaCap, setDailyQuotaCap] = React.useState("10000");
  const [syncsPerUserPerDay, setSyncsPerUserPerDay] = React.useState("8");
  const [otpExpiryMinutes, setOtpExpiryMinutes] = React.useState("10");
  const [maintenanceMode, setMaintenanceMode] = React.useState(false);
  const [notice, setNotice] = React.useState<string | null>(null);

  function handleSave(event: React.FormEvent) {
    event.preventDefault();
    setNotice(
      "Platform setting persistence (/api/admin/settings) is not yet wired. No fake configuration update was saved.",
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <FixtureBanner label="Admin platform settings are currently displaying fixture defaults." />

      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Platform Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Configure YouTube API quota guardrails, OTP lifespans, and platform maintenance controls.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Settings className="size-4 text-primary" /> Quota &amp; Security Controls
            </CardTitle>
            <CardDescription>
              Server-enforced limits backed by Redis sliding windows and PostgreSQL PlatformSetting.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="admin-yt-quota">YouTube API daily quota cap</Label>
              <Input
                id="admin-yt-quota"
                type="number"
                value={dailyQuotaCap}
                onChange={(event) => setDailyQuotaCap(event.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="admin-sync-limit">Playlist syncs / user / day</Label>
              <Input
                id="admin-sync-limit"
                type="number"
                value={syncsPerUserPerDay}
                onChange={(event) => setSyncsPerUserPerDay(event.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="admin-otp-ttl">OTP expiry (minutes)</Label>
              <Input
                id="admin-otp-ttl"
                type="number"
                value={otpExpiryMinutes}
                onChange={(event) => setOtpExpiryMinutes(event.target.value)}
              />
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border p-3.5">
              <div>
                <Label htmlFor="admin-maintenance">Maintenance Mode</Label>
                <p className="text-xs text-muted-foreground">Pause new playlist imports</p>
              </div>
              <Switch
                id="admin-maintenance"
                checked={maintenanceMode}
                onCheckedChange={setMaintenanceMode}
              />
            </div>
          </CardContent>
        </Card>

        {notice ? (
          <div
            role="status"
            className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" />
            <span>{notice}</span>
          </div>
        ) : null}

        <div className="flex justify-end">
          <Button type="submit" className="gap-1.5">
            <CheckCircle2 className="size-4" /> Save Platform Settings
          </Button>
        </div>
      </form>
    </div>
  );
}
