"use client";

import * as React from "react";
import { CheckCircle2, Clock, Flame, Play, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function LandingShowcase() {
  const [annualBilling, setAnnualBilling] = React.useState(true);

  return (
    <div className="space-y-20">
      {/* Product Screenshot Showcase */}
      <section aria-label="Product showcase" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-card p-3 shadow-sm sm:p-5">
          <Tabs defaultValue="workspace" className="gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-destructive/70" />
                <span className="size-2.5 rounded-full bg-amber-400/80" />
                <span className="size-2.5 rounded-full bg-success" />
                <span className="ml-2 font-mono text-xs text-muted-foreground">
                  app.learntrack.dev / workspace
                </span>
              </div>
              <TabsList>
                <TabsTrigger value="workspace">Learning Workspace</TabsTrigger>
                <TabsTrigger value="dashboard">Overview Dashboard</TabsTrigger>
                <TabsTrigger value="analytics">Consistency Heatmap</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="workspace">
              <div className="grid gap-4 lg:grid-cols-12">
                <div className="rounded-xl border border-border bg-muted/40 p-3.5 lg:col-span-3">
                  <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
                    <span>MIT 6.824</span>
                    <span className="text-success font-semibold">50%</span>
                  </div>
                  <Progress value={50} className="mt-2 h-1.5" />
                  <div className="mt-4 space-y-2">
                    {[
                      { num: "01", title: "MapReduce Architecture", done: true },
                      { num: "02", title: "RPC & Go Concurrency", done: true },
                      { num: "03", title: "Primary-Backup & GFS", done: true },
                      { num: "04", title: "Raft Consensus (32:40)", active: true },
                      { num: "05", title: "Linearizability & Zookeeper" },
                    ].map((lec) => (
                      <div
                        key={lec.num}
                        className={`flex items-center gap-2.5 rounded-lg border px-2.5 py-2 text-xs ${
                          lec.active
                            ? "border-primary/40 bg-primary/10 font-medium text-foreground"
                            : "border-transparent bg-card/80 text-muted-foreground"
                        }`}
                      >
                        {lec.done ? (
                          <CheckCircle2 className="size-3.5 shrink-0 text-success" />
                        ) : (
                          <Play className="size-3.5 shrink-0 text-primary" />
                        )}
                        <span className="truncate">
                          {lec.num}. {lec.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 lg:col-span-6">
                  <div className="relative flex aspect-video flex-col justify-between overflow-hidden rounded-xl border border-border bg-slate-950 p-5 text-slate-100">
                    <div className="flex items-center justify-between">
                      <Badge className="bg-primary text-primary-foreground">
                        Resume at 32:40
                      </Badge>
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-900/90 px-2.5 py-1 font-mono text-xs text-emerald-400">
                        <Clock className="size-3.5" /> 24:18 Focus
                      </span>
                    </div>
                    <div className="my-auto flex flex-col items-center text-center">
                      <div className="mb-3 flex size-14 items-center justify-center rounded-full bg-primary/90 text-white shadow-lg">
                        <Play className="ml-0.5 size-6 fill-current" />
                      </div>
                      <p className="text-sm font-semibold">
                        Lecture 4: Raft Consensus — Leader Election &amp; Log Replication
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Distraction-free YouTube IFrame Player with auto-saved timestamps
                      </p>
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                        <div className="h-full w-[56%] rounded-full bg-primary" />
                      </div>
                      <div className="flex justify-between font-mono text-[11px] text-slate-400">
                        <span>32:40</span>
                        <span>58:00</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-border bg-muted/40 p-3.5 lg:col-span-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-foreground">Lecture Notes</span>
                    <Badge variant="outline" className="text-[10px]">
                      Synced
                    </Badge>
                  </div>
                  <div className="mt-3 space-y-2.5 text-xs text-muted-foreground">
                    <div className="rounded-lg border border-border bg-card p-2.5">
                      <span className="font-mono text-[10px] text-primary">14:05</span>
                      <p className="mt-1 text-foreground">
                        Election restriction guarantees newly elected leaders hold all committed log entries.
                      </p>
                    </div>
                    <div className="rounded-lg border border-border bg-card p-2.5">
                      <span className="font-mono text-[10px] text-primary">29:18</span>
                      <p className="mt-1 text-foreground">
                        Heartbeat RPCs reset follower election timers and carry commitIndex updates.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="dashboard">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: "Today's Study Time", value: "64m", sub: "71% of 90m daily goal" },
                  { label: "Completed Lectures", value: "42", sub: "+6 this week" },
                  { label: "Habit Streak", value: "14 days", sub: "Personal best: 21d" },
                  { label: "Active Playlists", value: "4", sub: "1 completed this month" },
                ].map((kpi) => (
                  <Card key={kpi.label}>
                    <CardContent className="pt-5">
                      <p className="text-xs text-muted-foreground">{kpi.label}</p>
                      <p className="mt-1.5 text-2xl font-semibold tracking-tight">{kpi.value}</p>
                      <p className="mt-1 text-xs text-success">{kpi.sub}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="analytics">
              <div className="rounded-xl border border-border bg-muted/30 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <p className="text-sm font-semibold">84-Day Productivity Heatmap</p>
                    <p className="text-xs text-muted-foreground">
                      Daily study consistency across playlists, Pomodoro sessions, and habits
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Flame className="size-4 text-success" />
                    <span className="font-medium text-foreground">89% consistency</span>
                  </div>
                </div>
                <div className="grid grid-cols-12 gap-1.5 sm:grid-cols-21">
                  {Array.from({ length: 84 }).map((_, idx) => {
                    const levels = [
                      "bg-muted",
                      "bg-emerald-500/25",
                      "bg-emerald-500/50",
                      "bg-emerald-500/75",
                      "bg-emerald-500",
                    ];
                    const shade = levels[(idx * 3 + 1) % levels.length];
                    return <div key={idx} className={`h-4 rounded-sm ${shade}`} />;
                  })}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Pricing Placeholder */}
      <section id="pricing" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-3 gap-1.5">
            <Sparkles className="size-3.5 text-primary" /> Transparent Pricing Placeholder
          </Badge>
          <h2 className="text-3xl font-semibold tracking-tight">
            Built for solo learners and growing cohorts
          </h2>
          <p className="mt-3 text-muted-foreground">
            Start free with structured playlist tracking. Upgrade when you need unlimited playlists,
            advanced analytics, and automated study digests.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-border bg-card p-1">
            <button
              type="button"
              onClick={() => setAnnualBilling(false)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                !annualBilling
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnualBilling(true)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                annualBilling
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Annual (Save 20%)
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {[
            {
              name: "Starter",
              price: "$0",
              cadence: "forever",
              description: "Everything independent learners need to organize their first courses.",
              features: [
                "Up to 3 active YouTube playlists",
                "Resume position & lecture completion tracking",
                "Built-in Pomodoro & Focus timer",
                "3 daily learning habits",
              ],
              cta: "Start free",
              highlighted: false,
            },
            {
              name: "Pro Learner",
              price: annualBilling ? "$9" : "$12",
              cadence: "/ month",
              description: "For dedicated developers, students, and career switchers.",
              features: [
                "Unlimited YouTube playlist imports & sync",
                "90-day productivity heatmap & deep analytics",
                "Weekly study planner & goal projections",
                "Resend email digests & streak reminders",
              ],
              cta: "Choose Pro",
              highlighted: true,
            },
            {
              name: "Creator & Team",
              price: annualBilling ? "$24" : "$29",
              cadence: "/ seat / month",
              description: "For study groups, bootcamps, and educational content creators.",
              features: [
                "Everything in Pro Learner",
                "Curated playlist templates & cohort progress",
                "Role-based admin console & audit logs",
                "Priority YouTube sync quota allocation",
              ],
              cta: "Contact sales",
              highlighted: false,
            },
          ].map((tier) => (
            <Card
              key={tier.name}
              className={tier.highlighted ? "border-primary shadow-md ring-1 ring-primary/20" : ""}
            >
              <CardContent className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">{tier.name}</h3>
                    {tier.highlighted ? (
                      <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                    ) : null}
                  </div>
                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className="text-3xl font-bold">{tier.price}</span>
                    <span className="text-sm text-muted-foreground">{tier.cadence}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{tier.description}</p>
                  <ul className="mt-6 space-y-2.5 text-sm">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="/register"
                  className={`mt-8 inline-flex h-10 items-center justify-center rounded-lg px-4 text-sm font-medium transition-colors ${
                    tier.highlighted
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "border border-border bg-background hover:bg-muted"
                  }`}
                >
                  {tier.cta}
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
