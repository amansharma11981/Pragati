"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ_ITEMS = [
  {
    q: "How does LearnTrack import YouTube playlists?",
    a: "Paste any public YouTube playlist URL or playlist ID. LearnTrack fetches structured metadata and lecture durations server-side via YouTube Data API v3, caches it cleanly, and turns it into a trackable course outline.",
  },
  {
    q: "Does LearnTrack replace the YouTube video player?",
    a: "No. LearnTrack embeds the official YouTube IFrame Player API inside a distraction-free three-column workspace while tracking resume timestamps, lecture completion, focus sessions, and personal notes.",
  },
  {
    q: "How does passwordless email OTP authentication work?",
    a: "Instead of managing another password, you enter your email address and receive a 6-digit one-time code via Resend. Codes are short-lived, cryptographically hashed, and rate-limited with Redis.",
  },
  {
    q: "Can I use LearnTrack for daily habits and weekly study scheduling?",
    a: "Yes. Beyond playlist tracking, LearnTrack includes a weekly study planner, daily learning goals, recurring habit check-ins, streak tracking, and an analytics dashboard with a productivity heatmap.",
  },
  {
    q: "Are teams and administrators supported?",
    a: "LearnTrack is architected as a multi-user SaaS platform with an isolated /admin console featuring user management, learner progress inspection, platform analytics, and audit logs.",
  },
];

export function LandingFaq() {
  return (
    <Accordion className="w-full rounded-xl border border-border bg-card px-5">
      {FAQ_ITEMS.map((item, idx) => (
        <AccordionItem key={item.q} value={`faq-${idx}`}>
          <AccordionTrigger className="py-4 text-base font-medium hover:no-underline">
            {item.q}
          </AccordionTrigger>
          <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
            {item.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
