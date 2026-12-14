import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Code2,
  Flame,
  GraduationCap,
  Layers,
  ListVideo,
  PlayCircle,
  ShieldCheck,
  Timer,
  Users,
  Video,
} from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { LandingFaq } from "@/components/marketing/landing-faq";
import { LandingNav } from "@/components/marketing/landing-nav";
import { LandingShowcase } from "@/components/marketing/landing-showcase";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const FEATURES = [
  {
    icon: ListVideo,
    title: "Instant Playlist Structuring",
    description:
      "Turn any YouTube playlist into an ordered curriculum with lecture durations, completion percentages, and sync support.",
  },
  {
    icon: PlayCircle,
    title: "Three-Column Learning Workspace",
    description:
      "Navigate lectures on the left, watch distraction-free in the center, and capture timestamped notes on the right.",
  },
  {
    icon: Timer,
    title: "Integrated Focus & Pomodoro Timer",
    description:
      "Track real study blocks linked directly to your active playlist and automatically log your daily study targets.",
  },
  {
    icon: Flame,
    title: "Habit Tracking & Streaks",
    description:
      "Build durable daily learning habits with customizable targets, monthly check-in calendars, and streak milestones.",
  },
  {
    icon: CalendarClock,
    title: "Weekly Study Planner",
    description:
      "Schedule lectures into realistic weekly time blocks and set goal completion dates backed by your pace.",
  },
  {
    icon: BarChart3,
    title: "Consistency Analytics & Heatmap",
    description:
      "Visualize weekly hours, monthly velocity, playlist completion ratios, and an 84-day productivity heatmap.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Import a YouTube playlist",
    description:
      "Paste a YouTube playlist URL. LearnTrack extracts all lectures, durations, and thumbnails cleanly.",
  },
  {
    step: "02",
    title: "Plan your weekly cadence",
    description:
      "Set a daily study target, schedule upcoming lectures, and attach a recurring study habit.",
  },
  {
    step: "03",
    title: "Study in focus mode",
    description:
      "Watch inside the distraction-free workspace with resume timestamps, focus timers, and lecture notes.",
  },
  {
    step: "04",
    title: "Compound your consistency",
    description:
      "Watch your heatmap fill up, unlock milestone badges, and finish every course you start.",
  },
];

const AUDIENCE_BENEFITS = [
  {
    icon: Code2,
    audience: "Developers",
    benefit:
      "Finish deep systems, Rust, or TypeScript lecture series without losing your place between coding sprints.",
  },
  {
    icon: GraduationCap,
    audience: "Students",
    benefit:
      "Organize university lecture playlists by exam deadline with structured study blocks and timestamped notes.",
  },
  {
    icon: Layers,
    audience: "Working Professionals",
    benefit:
      "Protect 45 focused minutes before or after work with daily study targets and streak accountability.",
  },
  {
    icon: Video,
    audience: "Content Creators",
    benefit:
      "Curate structured multi-part educational playlists and verify learner flow and pacing.",
  },
  {
    icon: BookOpen,
    audience: "Independent Learners",
    benefit:
      "Replace chaotic browser tabs and Watch Later lists with one calm, measurable learning workspace.",
  },
  {
    icon: Users,
    audience: "Teams & Admins",
    benefit:
      "Monitor platform-wide engagement, audit activity, and configure workspace quotas from /admin.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <LandingNav />

      <main className="space-y-24 pb-24">
        {/* Hero */}
        <section className="relative overflow-hidden pt-16 sm:pt-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.14),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.18),transparent_65%)]"
          />
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <Badge variant="outline" className="mb-5 gap-1.5 px-3 py-1 text-xs">
              <ShieldCheck className="size-3.5 text-success" />
              Structured Learning Productivity for YouTube Playlists
            </Badge>

            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
              Learn with purpose.
              <span className="block text-primary">Track every step. Build consistency.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              LearnTrack converts scattered YouTube playlists into structured learning journeys—combining
              lecture progress, resume timestamps, focus timers, daily habits, and consistency analytics in
              one calm workspace.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/register">
                <Button size="lg" className="h-11 gap-2 px-6">
                  Start your learning journey
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="outline" size="lg" className="h-11 px-6">
                  Explore workspace preview
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="ghost" size="lg" className="h-11 px-5">
                  Sign in with email OTP
                </Button>
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-success" /> Passwordless 6-digit OTP
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-success" /> Official YouTube IFrame Player
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-success" /> Light &amp; Dark workspace themes
              </span>
            </div>
          </div>
        </section>

        {/* Interactive Product Showcase + Pricing Placeholder */}
        <LandingShowcase />

        {/* Feature Sections */}
        <section id="features" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Core Capabilities
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">
              Everything you need to finish what you start
            </h2>
            <p className="mt-3 text-muted-foreground">
              Purpose-built around deliberate study loops—without algorithmic distraction feeds.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="transition-colors hover:border-primary/40">
                  <CardContent className="p-6">
                    <div className="mb-4 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="text-base font-semibold">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* How it Works */}
        <section id="how-it-works" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                Workflow
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                From messy playlist tabs to measurable mastery in four steps
              </h2>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {HOW_IT_WORKS.map((item) => (
                <div key={item.step} className="space-y-2.5 border-l-2 border-primary/30 pl-4">
                  <span className="font-mono text-xs font-semibold text-primary">
                    STEP {item.step}
                  </span>
                  <h3 className="text-base font-semibold">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits by Audience */}
        <section id="benefits" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Who It&apos;s For
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">
              Designed for focused self-directed learners
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {AUDIENCE_BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.audience}
                  className="flex gap-3.5 rounded-xl border border-border bg-card p-5"
                >
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-success/10 text-success">
                    <Icon className="size-4.5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">{item.audience}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.benefit}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">FAQ</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">
              Frequently asked questions
            </h2>
          </div>
          <LandingFaq />
        </section>

        {/* Bottom CTA */}
        <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-primary/25 bg-primary/5 p-8 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                Ready to finish your next YouTube course?
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Create your LearnTrack account with passwordless email OTP or explore the workspace.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/login">
                <Button variant="outline">Log in</Button>
              </Link>
              <Link href="/register">
                <Button className="gap-2">
                  Create free account <ArrowRight className="size-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="space-y-2">
            <BrandLogo href="/" subtitle="Learn with purpose. Track every step. Build consistency." />
            <p className="text-xs text-muted-foreground">
              © 2026 LearnTrack. Built with Next.js, PostgreSQL, Prisma, Redis, and YouTube APIs.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
            <Link href="/dashboard" className="hover:text-foreground">
              Overview
            </Link>
            <Link href="/playlists" className="hover:text-foreground">
              Playlists
            </Link>
            <Link href="/learn" className="hover:text-foreground">
              Workspace
            </Link>
            <Link href="/admin" className="hover:text-foreground">
              Admin
            </Link>
            <Link href="/login" className="hover:text-foreground">
              Log in
            </Link>
            <ThemeSwitcher />
          </div>
        </div>
      </footer>
    </div>
  );
}
