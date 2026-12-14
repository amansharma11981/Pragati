/**
 * TEMPORARY UI FIXTURES
 * ---------------------
 * Used exclusively to render UI layouts and interactive workflows before the
 * corresponding backend API routes and Prisma repositories are wired.
 * Never treat these fixtures as persisted user data or authentication state.
 */

export interface FixtureLecture {
  id: string;
  youtubeVideoId: string;
  position: number;
  title: string;
  durationSeconds: number;
  watchedSeconds: number;
  lastPositionSeconds: number;
  isCompleted: boolean;
  notes: string;
}

export interface FixturePlaylist {
  id: string;
  youtubePlaylistId: string;
  title: string;
  channelTitle: string;
  category: string;
  status: "ACTIVE" | "COMPLETED" | "ARCHIVED";
  totalDurationSeconds: number;
  lastActivityLabel: string;
  description: string;
  lectures: FixtureLecture[];
}

export interface FixtureHabit {
  id: string;
  title: string;
  description: string;
  targetMinutes: number;
  frequency: "DAILY" | "WEEKDAYS" | "CUSTOM";
  color: string;
  currentStreak: number;
  longestStreak: number;
  completedToday: boolean;
  weeklyRates: number[];
  completedDates: string[];
}

export interface FixtureStudyTask {
  id: string;
  title: string;
  playlistId?: string;
  playlistTitle?: string;
  scheduledDate: string;
  dayLabel: string;
  startTime: string;
  plannedMinutes: number;
  status: "PENDING" | "IN_PROGRESS" | "COMPLETED" | "SKIPPED";
}

export interface FixtureStudyGoal {
  id: string;
  title: string;
  playlistTitle?: string;
  targetMinutesPerDay: number;
  targetDate: string;
  progressPercent: number;
  status: "ACTIVE" | "COMPLETED" | "PAUSED";
}

export interface FixtureNotification {
  id: string;
  type: "REMINDER" | "STREAK" | "ACHIEVEMENT" | "SYSTEM";
  title: string;
  message: string;
  timeAgo: string;
  isRead: boolean;
  actionUrl: string;
}

export interface FixtureAchievement {
  id: string;
  code: string;
  title: string;
  description: string;
  category: "STREAK" | "STUDY_TIME" | "PLAYLISTS" | "HABITS";
  unlocked: boolean;
  unlockedAt?: string;
  currentValue: number;
  targetValue: number;
}

export interface FixtureAdminUser {
  id: string;
  name: string;
  email: string;
  role: "USER" | "ADMIN";
  status: "ACTIVE" | "SUSPENDED";
  playlistsCount: number;
  totalStudyHours: number;
  currentStreak: number;
  joinedAt: string;
  lastActiveAt: string;
}

export interface FixtureAuditLog {
  id: string;
  actorEmail: string;
  action: string;
  targetType: string;
  targetId: string;
  summary: string;
  ipAddress: string;
  createdAt: string;
}

export const FIXTURE_USER_PROFILE = {
  id: "fixture-user-1",
  name: "Aarav Mehta",
  email: "aarav.mehta@learntrack.dev",
  role: "USER" as const,
  dailyStudyGoalMinutes: 90,
  timezone: "Asia/Kolkata",
  todayStudyMinutes: 64,
  completedLecturesTotal: 42,
  habitStreakDays: 14,
};

export const FIXTURE_PLAYLISTS: FixturePlaylist[] = [
  {
    id: "pl-distributed-systems",
    youtubePlaylistId: "PLrw6a1wE39_tb2fErI4-WkMbsvGQk9_UB",
    title: "Distributed Systems Engineering (MIT 6.824)",
    channelTitle: "Systems Engineering Archive",
    category: "Computer Science",
    status: "ACTIVE",
    totalDurationSeconds: 18900,
    lastActivityLabel: "2 hours ago",
    description:
      "Deep dive into MapReduce, Raft consensus, fault tolerance, distributed transactions, and linearizability.",
    lectures: [
      {
        id: "vid-ds-1",
        youtubeVideoId: "cQP8WApzIQQ",
        position: 1,
        title: "Lecture 1: Introduction & MapReduce Architecture",
        durationSeconds: 3120,
        watchedSeconds: 3120,
        lastPositionSeconds: 3120,
        isCompleted: true,
        notes:
          "Key takeaway: Master coordinates workers via RPC; idempotent tasks simplify crash recovery.",
      },
      {
        id: "vid-ds-2",
        youtubeVideoId: "R2-9NZejEug",
        position: 2,
        title: "Lecture 2: RPC, Threads & Go Concurrency Patterns",
        durationSeconds: 2940,
        watchedSeconds: 2940,
        lastPositionSeconds: 2940,
        isCompleted: true,
        notes: "Use context deadlines and bounded worker pools to prevent goroutine leaks.",
      },
      {
        id: "vid-ds-3",
        youtubeVideoId: "64Zp3tzNbx0",
        position: 3,
        title: "Lecture 3: Primary-Backup Replication & GFS",
        durationSeconds: 3360,
        watchedSeconds: 3360,
        lastPositionSeconds: 3360,
        isCompleted: true,
        notes: "Separate control plane (master metadata) from data plane (chunkservers).",
      },
      {
        id: "vid-ds-4",
        youtubeVideoId: "64Zp3tzNbx1",
        position: 4,
        title: "Lecture 4: Raft Consensus — Leader Election & Log Replication",
        durationSeconds: 3480,
        watchedSeconds: 1960,
        lastPositionSeconds: 1960,
        isCompleted: false,
        notes:
          "Review safety invariant: Election restriction ensures leader has all committed entries.",
      },
      {
        id: "vid-ds-5",
        youtubeVideoId: "64Zp3tzNbx2",
        position: 5,
        title: "Lecture 5: Linearizability & ZooKeeper Coordination",
        durationSeconds: 3000,
        watchedSeconds: 0,
        lastPositionSeconds: 0,
        isCompleted: false,
        notes: "",
      },
      {
        id: "vid-ds-6",
        youtubeVideoId: "64Zp3tzNbx3",
        position: 6,
        title: "Lecture 6: Two-Phase Commit & Spanner TrueTime",
        durationSeconds: 3000,
        watchedSeconds: 0,
        lastPositionSeconds: 0,
        isCompleted: false,
        notes: "",
      },
    ],
  },
  {
    id: "pl-typescript-architecture",
    youtubePlaylistId: "PLlasXeu85E9cQ32gLCvAvr9vNaUccPVNP",
    title: "Production TypeScript & Next.js SaaS Patterns",
    channelTitle: "Fullstack Craft",
    category: "Web Development",
    status: "ACTIVE",
    totalDurationSeconds: 11400,
    lastActivityLabel: "Yesterday",
    description:
      "Modular monolith architecture, strict type modeling with Zod, PostgreSQL indexing, and Redis caching.",
    lectures: [
      {
        id: "vid-ts-1",
        youtubeVideoId: "dQw4w9WgXcQ",
        position: 1,
        title: "Module Boundaries & Domain Layering",
        durationSeconds: 2100,
        watchedSeconds: 2100,
        lastPositionSeconds: 2100,
        isCompleted: true,
        notes: "Keep Route Handlers thin; delegate authorization and domain logic to services.",
      },
      {
        id: "vid-ts-2",
        youtubeVideoId: "M7lc1UVf-VE",
        position: 2,
        title: "Schema-First Validation with Zod & React Hook Form",
        durationSeconds: 2400,
        watchedSeconds: 2400,
        lastPositionSeconds: 2400,
        isCompleted: true,
        notes: "Share input schemas cleanly between API boundaries and client forms.",
      },
      {
        id: "vid-ts-3",
        youtubeVideoId: "jNQXAC9IVRw",
        position: 3,
        title: "Sliding-Window Rate Limiting with Redis",
        durationSeconds: 2700,
        watchedSeconds: 1120,
        lastPositionSeconds: 1120,
        isCompleted: false,
        notes: "Sorted sets (`ZREMRANGEBYSCORE` + `ZADD` + `ZCARD`) give atomic window limits.",
      },
      {
        id: "vid-ts-4",
        youtubeVideoId: "aqz-KE-bpKQ",
        position: 4,
        title: "Playwright End-to-End Verification Strategies",
        durationSeconds: 4200,
        watchedSeconds: 0,
        lastPositionSeconds: 0,
        isCompleted: false,
        notes: "",
      },
    ],
  },
  {
    id: "pl-system-design-interviews",
    youtubePlaylistId: "PLMCXHnjXnTnvo6alSjVkgxV-VH6EPyvoX",
    title: "System Design Fundamentals & Case Studies",
    channelTitle: "Architecture Lab",
    category: "Architecture",
    status: "COMPLETED",
    totalDurationSeconds: 9600,
    lastActivityLabel: "4 days ago",
    description:
      "Load balancing, consistent hashing, event-driven queues, and observability at scale.",
    lectures: [
      {
        id: "vid-sd-1",
        youtubeVideoId: "xpDnVSmNFX0",
        position: 1,
        title: "Consistent Hashing & Partitioning",
        durationSeconds: 2400,
        watchedSeconds: 2400,
        lastPositionSeconds: 2400,
        isCompleted: true,
        notes: "Virtual nodes balance uneven shard distribution.",
      },
      {
        id: "vid-sd-2",
        youtubeVideoId: "bUHFg8CZFws",
        position: 2,
        title: "Rate Limiters & Backpressure",
        durationSeconds: 2400,
        watchedSeconds: 2400,
        lastPositionSeconds: 2400,
        isCompleted: true,
        notes: "Token bucket handles bursts cleanly.",
      },
      {
        id: "vid-sd-3",
        youtubeVideoId: "fMZMm_0ZhK4",
        position: 3,
        title: "Distributed Cache Invalidation Patterns",
        durationSeconds: 2400,
        watchedSeconds: 2400,
        lastPositionSeconds: 2400,
        isCompleted: true,
        notes: "Combine TTLs with write-through invalidation on mutations.",
      },
      {
        id: "vid-sd-4",
        youtubeVideoId: "iJCV_2H9xD0",
        position: 4,
        title: "Multi-Region Observability & SLOs",
        durationSeconds: 2400,
        watchedSeconds: 2400,
        lastPositionSeconds: 2400,
        isCompleted: true,
        notes: "Track p95/p99 latency budgets separately from error rate.",
      },
    ],
  },
  {
    id: "pl-data-viz-design",
    youtubePlaylistId: "PL4cUxeGkcC9gUgrFVh4R7xW_2-9dK8u3z",
    title: "Visualizing Data & SaaS UI Craft",
    channelTitle: "Design Systems Guild",
    category: "Design",
    status: "ACTIVE",
    totalDurationSeconds: 7200,
    lastActivityLabel: "6 days ago",
    description:
      "Typography scales, accessible color contrast, keyboard navigation, and telemetry charts.",
    lectures: [
      {
        id: "vid-dv-1",
        youtubeVideoId: "Tn6-PIqc4UM",
        position: 1,
        title: "Information Density & Whitespace in Productivity Apps",
        durationSeconds: 2400,
        watchedSeconds: 2400,
        lastPositionSeconds: 2400,
        isCompleted: true,
        notes: "Use 1px subtle dividers instead of heavy drop shadows.",
      },
      {
        id: "vid-dv-2",
        youtubeVideoId: "kXYiU_JCYtU",
        position: 2,
        title: "WCAG AA Contrast Across Light & Dark Surfaces",
        durationSeconds: 2400,
        watchedSeconds: 600,
        lastPositionSeconds: 600,
        isCompleted: false,
        notes: "",
      },
      {
        id: "vid-dv-3",
        youtubeVideoId: "3JZ_D3ELwOQ",
        position: 3,
        title: "Designing Scannable Dashboards & Heatmaps",
        durationSeconds: 2400,
        watchedSeconds: 0,
        lastPositionSeconds: 0,
        isCompleted: false,
        notes: "",
      },
    ],
  },
];

export const FIXTURE_WEEKLY_STUDY_DATA = [
  { day: "Mon", minutes: 75, target: 90, lectures: 2 },
  { day: "Tue", minutes: 95, target: 90, lectures: 3 },
  { day: "Wed", minutes: 60, target: 90, lectures: 1 },
  { day: "Thu", minutes: 110, target: 90, lectures: 3 },
  { day: "Fri", minutes: 85, target: 90, lectures: 2 },
  { day: "Sat", minutes: 120, target: 90, lectures: 4 },
  { day: "Sun", minutes: 64, target: 90, lectures: 2 },
];

export const FIXTURE_MONTHLY_STUDY_DATA = [
  { week: "Wk 1", hours: 7.4, sessions: 9 },
  { week: "Wk 2", hours: 9.2, sessions: 11 },
  { week: "Wk 3", hours: 8.1, sessions: 10 },
  { week: "Wk 4", hours: 10.6, sessions: 13 },
];

export const FIXTURE_HABITS: FixtureHabit[] = [
  {
    id: "hab-deep-study",
    title: "Morning Deep Study Block",
    description: "Complete at least 45 minutes of focused lecture study before noon.",
    targetMinutes: 45,
    frequency: "DAILY",
    color: "#2563EB",
    currentStreak: 14,
    longestStreak: 21,
    completedToday: true,
    weeklyRates: [100, 100, 100, 100, 100, 100, 100],
    completedDates: [
      "2026-12-01",
      "2026-12-02",
      "2026-12-03",
      "2026-12-04",
      "2026-12-05",
      "2026-12-06",
      "2026-12-07",
      "2026-12-08",
      "2026-12-09",
      "2026-12-10",
      "2026-12-11",
      "2026-12-12",
      "2026-12-13",
      "2026-12-14",
      "2026-12-15",
    ],
  },
  {
    id: "hab-lecture-notes",
    title: "Timestamped Note Synthesis",
    description: "Write at least 3 bullet summaries after finishing any video lecture.",
    targetMinutes: 15,
    frequency: "DAILY",
    color: "#16A34A",
    currentStreak: 9,
    longestStreak: 16,
    completedToday: false,
    weeklyRates: [100, 100, 0, 100, 100, 100, 100],
    completedDates: [
      "2026-12-06",
      "2026-12-07",
      "2026-12-08",
      "2026-12-09",
      "2026-12-10",
      "2026-12-11",
      "2026-12-12",
      "2026-12-13",
      "2026-12-14",
    ],
  },
  {
    id: "hab-evening-review",
    title: "Weekend Architecture Review",
    description: "Revisit completed playlist notes and plan next week's study queue.",
    targetMinutes: 30,
    frequency: "WEEKDAYS",
    color: "#0EA5E9",
    currentStreak: 5,
    longestStreak: 12,
    completedToday: false,
    weeklyRates: [100, 100, 100, 0, 100, 100, 0],
    completedDates: [
      "2026-12-03",
      "2026-12-04",
      "2026-12-10",
      "2026-12-11",
      "2026-12-14",
    ],
  },
];

export const FIXTURE_STUDY_GOALS: FixtureStudyGoal[] = [
  {
    id: "goal-mit-6824",
    title: "Finish MIT 6.824 Distributed Systems",
    playlistTitle: "Distributed Systems Engineering (MIT 6.824)",
    targetMinutesPerDay: 60,
    targetDate: "2026-12-28",
    progressPercent: 58,
    status: "ACTIVE",
  },
  {
    id: "goal-ts-saas",
    title: "Complete Production TypeScript Modules",
    playlistTitle: "Production TypeScript & Next.js SaaS Patterns",
    targetMinutesPerDay: 45,
    targetDate: "2026-12-22",
    progressPercent: 62,
    status: "ACTIVE",
  },
];

export const FIXTURE_STUDY_TASKS: FixtureStudyTask[] = [
  {
    id: "task-1",
    title: "Finish Lecture 4: Raft Consensus & Leader Election",
    playlistId: "pl-distributed-systems",
    playlistTitle: "Distributed Systems Engineering (MIT 6.824)",
    scheduledDate: "2026-12-15",
    dayLabel: "Tue",
    startTime: "08:30",
    plannedMinutes: 45,
    status: "IN_PROGRESS",
  },
  {
    id: "task-2",
    title: "Watch Sliding-Window Rate Limiting with Redis",
    playlistId: "pl-typescript-architecture",
    playlistTitle: "Production TypeScript & Next.js SaaS Patterns",
    scheduledDate: "2026-12-15",
    dayLabel: "Tue",
    startTime: "19:00",
    plannedMinutes: 35,
    status: "PENDING",
  },
  {
    id: "task-3",
    title: "Lecture 5: Linearizability & ZooKeeper",
    playlistId: "pl-distributed-systems",
    playlistTitle: "Distributed Systems Engineering (MIT 6.824)",
    scheduledDate: "2026-12-16",
    dayLabel: "Wed",
    startTime: "08:30",
    plannedMinutes: 50,
    status: "PENDING",
  },
  {
    id: "task-4",
    title: "WCAG AA Contrast Review & Notes",
    playlistId: "pl-data-viz-design",
    playlistTitle: "Visualizing Data & SaaS UI Craft",
    scheduledDate: "2026-12-17",
    dayLabel: "Thu",
    startTime: "20:00",
    plannedMinutes: 30,
    status: "PENDING",
  },
  {
    id: "task-5",
    title: "Playwright End-to-End Verification Lab",
    playlistId: "pl-typescript-architecture",
    playlistTitle: "Production TypeScript & Next.js SaaS Patterns",
    scheduledDate: "2026-12-18",
    dayLabel: "Fri",
    startTime: "09:00",
    plannedMinutes: 60,
    status: "PENDING",
  },
  {
    id: "task-6",
    title: "Lecture 6: Two-Phase Commit & Spanner",
    playlistId: "pl-distributed-systems",
    playlistTitle: "Distributed Systems Engineering (MIT 6.824)",
    scheduledDate: "2026-12-19",
    dayLabel: "Sat",
    startTime: "10:00",
    plannedMinutes: 55,
    status: "PENDING",
  },
];

export const FIXTURE_RECENT_ACTIVITY = [
  {
    id: "act-1",
    action: "Resumed Lecture 4 at 32:40",
    subject: "Distributed Systems Engineering (MIT 6.824)",
    timeAgo: "2h ago",
    kind: "playback" as const,
  },
  {
    id: "act-2",
    action: "Completed 45m Focus Session",
    subject: "Morning Deep Study Block",
    timeAgo: "4h ago",
    kind: "session" as const,
  },
  {
    id: "act-3",
    action: "Unlocked 14-Day Consistency Streak",
    subject: "Achievements",
    timeAgo: "Yesterday",
    kind: "achievement" as const,
  },
  {
    id: "act-4",
    action: "Completed Lecture 2 & saved notes",
    subject: "Production TypeScript & Next.js SaaS Patterns",
    timeAgo: "Yesterday",
    kind: "completed" as const,
  },
];

export const FIXTURE_NOTIFICATIONS: FixtureNotification[] = [
  {
    id: "notif-1",
    type: "STREAK",
    title: "14-day study streak active",
    message: "Log 26 more minutes today to hit your 90-minute daily target.",
    timeAgo: "18m ago",
    isRead: false,
    actionUrl: "/habits",
  },
  {
    id: "notif-2",
    type: "REMINDER",
    title: "Scheduled session at 19:00",
    message: "Sliding-Window Rate Limiting with Redis (35 mins planned).",
    timeAgo: "1h ago",
    isRead: false,
    actionUrl: "/planner",
  },
  {
    id: "notif-3",
    type: "ACHIEVEMENT",
    title: "Badge unlocked: Playlist Finisher",
    message: "You completed System Design Fundamentals & Case Studies.",
    timeAgo: "4d ago",
    isRead: true,
    actionUrl: "/achievements",
  },
];

export const FIXTURE_ACHIEVEMENTS: FixtureAchievement[] = [
  {
    id: "ach-1",
    code: "FIRST_PLAYLIST",
    title: "Structured Starter",
    description: "Import your first YouTube playlist into LearnTrack.",
    category: "PLAYLISTS",
    unlocked: true,
    unlockedAt: "Nov 18, 2026",
    currentValue: 4,
    targetValue: 1,
  },
  {
    id: "ach-2",
    code: "STREAK_7",
    title: "7-Day Momentum",
    description: "Maintain a daily study habit for 7 consecutive days.",
    category: "STREAK",
    unlocked: true,
    unlockedAt: "Dec 08, 2026",
    currentValue: 14,
    targetValue: 7,
  },
  {
    id: "ach-3",
    code: "STREAK_14",
    title: "Fortnight Focus",
    description: "Complete your primary learning habit 14 days in a row.",
    category: "STREAK",
    unlocked: true,
    unlockedAt: "Dec 15, 2026",
    currentValue: 14,
    targetValue: 14,
  },
  {
    id: "ach-4",
    code: "PLAYLIST_COMPLETE",
    title: "Playlist Finisher",
    description: "Watch and complete 100% of lectures in an imported playlist.",
    category: "PLAYLISTS",
    unlocked: true,
    unlockedAt: "Dec 11, 2026",
    currentValue: 1,
    targetValue: 1,
  },
  {
    id: "ach-5",
    code: "HOURS_50",
    title: "Deep Work Scholar",
    description: "Accumulate 50 hours of tracked study sessions.",
    category: "STUDY_TIME",
    unlocked: false,
    currentValue: 35,
    targetValue: 50,
  },
  {
    id: "ach-6",
    code: "STREAK_30",
    title: "30-Day Consistency Master",
    description: "Sustain an unbroken 30-day learning habit streak.",
    category: "HABITS",
    unlocked: false,
    currentValue: 14,
    targetValue: 30,
  },
];

export const FIXTURE_STUDY_HISTORY = [
  {
    id: "hist-1",
    date: "Dec 15, 2026",
    playlist: "Distributed Systems Engineering (MIT 6.824)",
    lecture: "Lecture 4: Raft Consensus — Leader Election",
    mode: "POMODORO",
    durationMinutes: 45,
  },
  {
    id: "hist-2",
    date: "Dec 14, 2026",
    playlist: "Production TypeScript & Next.js SaaS Patterns",
    lecture: "Sliding-Window Rate Limiting with Redis",
    mode: "FOCUS",
    durationMinutes: 50,
  },
  {
    id: "hist-3",
    date: "Dec 14, 2026",
    playlist: "Distributed Systems Engineering (MIT 6.824)",
    lecture: "Lecture 3: Primary-Backup Replication & GFS",
    mode: "FOCUS",
    durationMinutes: 60,
  },
  {
    id: "hist-4",
    date: "Dec 13, 2026",
    playlist: "Visualizing Data & SaaS UI Craft",
    lecture: "Information Density & Whitespace in Productivity Apps",
    mode: "FREE",
    durationMinutes: 40,
  },
  {
    id: "hist-5",
    date: "Dec 11, 2026",
    playlist: "System Design Fundamentals & Case Studies",
    lecture: "Multi-Region Observability & SLOs",
    mode: "POMODORO",
    durationMinutes: 45,
  },
];

export const FIXTURE_HEATMAP_DAYS = Array.from({ length: 84 }).map((_, index) => {
  const levelPattern = [1, 2, 3, 2, 4, 3, 0, 2, 3, 4, 1, 2, 3, 4];
  const level = levelPattern[index % levelPattern.length] ?? 0;
  const minutes = level === 0 ? 0 : level * 25 + ((index * 7) % 15);
  return {
    index,
    label: `Day ${index + 1}`,
    minutes,
    level: level as 0 | 1 | 2 | 3 | 4,
  };
});

export const FIXTURE_ADMIN_USERS: FixtureAdminUser[] = [
  {
    id: "usr-1",
    name: "Aarav Mehta",
    email: "aarav.mehta@learntrack.dev",
    role: "USER",
    status: "ACTIVE",
    playlistsCount: 4,
    totalStudyHours: 35.3,
    currentStreak: 14,
    joinedAt: "2026-10-12",
    lastActiveAt: "2 hours ago",
  },
  {
    id: "usr-2",
    name: "Elena Rostova",
    email: "elena@cloudstudio.io",
    role: "ADMIN",
    status: "ACTIVE",
    playlistsCount: 7,
    totalStudyHours: 82.4,
    currentStreak: 29,
    joinedAt: "2026-09-01",
    lastActiveAt: "15 mins ago",
  },
  {
    id: "usr-3",
    name: "Marcus Vance",
    email: "marcus.vance@university.edu",
    role: "USER",
    status: "ACTIVE",
    playlistsCount: 6,
    totalStudyHours: 48.0,
    currentStreak: 8,
    joinedAt: "2026-10-28",
    lastActiveAt: "Yesterday",
  },
  {
    id: "usr-4",
    name: "Priya Nair",
    email: "priya.nair@frontendlab.in",
    role: "USER",
    status: "ACTIVE",
    playlistsCount: 3,
    totalStudyHours: 21.5,
    currentStreak: 5,
    joinedAt: "2026-11-14",
    lastActiveAt: "3 days ago",
  },
  {
    id: "usr-5",
    name: "Devon Brooks",
    email: "devon.b@spamcheck.org",
    role: "USER",
    status: "SUSPENDED",
    playlistsCount: 1,
    totalStudyHours: 1.2,
    currentStreak: 0,
    joinedAt: "2026-12-01",
    lastActiveAt: "10 days ago",
  },
];

export const FIXTURE_ADMIN_PLATFORM_SERIES = [
  { month: "Jul", activeUsers: 410, studyHours: 1840, playlistsImported: 620 },
  { month: "Aug", activeUsers: 560, studyHours: 2490, playlistsImported: 840 },
  { month: "Sep", activeUsers: 740, studyHours: 3320, playlistsImported: 1120 },
  { month: "Oct", activeUsers: 980, studyHours: 4510, playlistsImported: 1490 },
  { month: "Nov", activeUsers: 1290, studyHours: 6180, playlistsImported: 2040 },
  { month: "Dec", activeUsers: 1580, studyHours: 7420, playlistsImported: 2480 },
];

export const FIXTURE_ADMIN_AUDIT_LOGS: FixtureAuditLog[] = [
  {
    id: "log-101",
    actorEmail: "elena@cloudstudio.io",
    action: "USER_STATUS_UPDATED",
    targetType: "User",
    targetId: "usr-5",
    summary: "Suspended user account due to automated playlist import rate abuse.",
    ipAddress: "198.51.100.24",
    createdAt: "2026-12-14 18:42 UTC",
  },
  {
    id: "log-102",
    actorEmail: "elena@cloudstudio.io",
    action: "PLATFORM_SETTING_UPDATED",
    targetType: "PlatformSetting",
    targetId: "youtube_daily_quota_cap",
    summary: "Adjusted per-user daily playlist sync limit from 10 to 8.",
    ipAddress: "198.51.100.24",
    createdAt: "2026-12-13 11:15 UTC",
  },
  {
    id: "log-103",
    actorEmail: "system@learntrack.dev",
    action: "CRON_DIGEST_DISPATCHED",
    targetType: "NotificationBatch",
    targetId: "batch-2026-12-12",
    summary: "Dispatched 1,142 weekly study consistency digests via Resend.",
    ipAddress: "127.0.0.1",
    createdAt: "2026-12-12 06:00 UTC",
  },
];
