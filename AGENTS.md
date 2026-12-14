<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# LearnTrack — Engineering & Architecture Guide (`AGENTS.md`)

## 1. Product Purpose

**LearnTrack** is a commercial multi-user SaaS learning productivity platform that converts YouTube playlists into structured learning journeys. Users can import playlists, track lecture completion and playback progress, run timed study sessions, build daily learning habits, schedule study plans, earn achievements, and analyze their learning consistency.

- **Tagline**: *Learn with purpose. Track every step. Build consistency.*
- **Target Audience**: Content creators, students, developers, working professionals, and independent learners.

---

## 2. Architecture (Modular Monolith)

LearnTrack is built as a **modular monolith** in Next.js App Router (`src/`). Never introduce unnecessary microservices.

### Directory Layout

```text
src/
├── app/                        # Next.js App Router pages, layouts, and API Route Handlers
│   ├── (marketing)/            # Public landing page
│   ├── (auth)/                 # Login, OTP request & verification, registration
│   ├── (app)/                  # Authenticated user workspace (dashboard, playlists, learn, planner, habits, analytics, achievements, settings)
│   ├── admin/                  # Visually separate admin management console
│   └── api/                    # REST/JSON Route Handlers delegating to module services
├── components/                 # Shared UI primitives (shadcn/ui) and layout/domain components
│   ├── ui/                     # Accessible shadcn/ui primitives
│   └── ...                     # Navigation, theme provider, charts, workspace shells
├── lib/                        # Cross-cutting infrastructure (db, redis, env, email, youtube, auth, logger, rate-limit)
├── modules/                    # Domain modules (strict separation of concerns)
│   ├── auth/                   # Authentication, OTP flows, sessions
│   ├── users/                  # User profiles, preferences, roles
│   ├── playlists/              # YouTube playlist import, sync, filtering, ownership
│   ├── videos/                 # Lecture metadata, durations, ordering
│   ├── playback/               # Resume timestamps, completion status, progress events
│   ├── study-sessions/         # Pomodoro / timed study sessions & logs
│   ├── habits/                 # Habit definitions, daily check-ins, streaks
│   ├── study-planning/         # Weekly schedules, study tasks, learning goals
│   ├── analytics/              # Aggregated study metrics, heatmaps, completion rates
│   ├── notifications/          # In-app notifications & Resend email digests
│   ├── achievements/           # Milestones, badges, unlock rules
│   └── admin/                  # Platform metrics, user management, audit logs, settings
└── test/                       # Shared Vitest setup and test utilities
```

### Layering Rules

1. **Routes / Components (`src/app/`)**: Handle HTTP parsing/rendering, request validation delegation, and session extraction only. **Keep business logic out of React components and Route Handlers.**
2. **Services (`src/modules/<domain>/<domain>.service.ts`)**: Contain all domain rules, authorization checks, quota checks, caching, and orchestration.
3. **Repositories (`src/modules/<domain>/<domain>.repository.ts`)**: Encapsulate all Prisma queries. Never leak raw Prisma client calls directly into UI components.
4. **Schemas & Types (`src/modules/<domain>/<domain>.schema.ts`)**: Zod schemas and TypeScript types shared across API boundaries and forms.
5. **Cross-module boundaries**: Modules communicate through exported service functions or typed domain interfaces—never reach directly into another module's repository tables without going through its service.

---

## 3. Coding Standards

- **TypeScript Strict Mode**: `strict: true`, `noUncheckedIndexedAccess: true`, `noImplicitOverride: true`, `noFallthroughCasesInSwitch: true` are enforced in `tsconfig.json`.
- **No `any`**: Avoid `any`. Use `unknown` + Zod parsing or explicit generics/discriminated unions.
- **No Silent Failures**: Surface explicit typed errors; log unexpected server errors cleanly without leaking stack traces or secrets to clients.
- **Immutability & Purity**: Keep pure domain calculations (streaks, completion percentages, heatmaps, ETA projections) in pure helper functions so they are trivially unit-tested.
- **Formatting & Linting**: Run `npm run lint` and `npm run format:check` before committing. All code must pass `npm run typecheck`.
- **No Overwriting Working Modules**: Always inspect existing files before modifying them.

---

## 4. Naming Conventions

- **Files & Folders**: `kebab-case` for files and directories (`study-sessions.service.ts`, `playlist-import-dialog.tsx`), except Next.js App Router conventions (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `route.ts`).
- **React Components**: `PascalCase` named exports matching file intent (`PlaylistImportDialog`).
- **Functions & Variables**: `camelCase` (`calculateCompletionPercentage`).
- **Types, Interfaces, Zod Schemas**: `PascalCase` for types/interfaces; `camelCase` ending in `Schema` for Zod schemas (`createHabitSchema`, `CreateHabitInput`).
- **Constants & Env Vars**: `UPPER_SNAKE_CASE`.
- **Module Files**: `<module>.schema.ts`, `<module>.repository.ts`, `<module>.service.ts`, `index.ts`.

---

## 5. Database Conventions (PostgreSQL + Prisma)

- **ORM**: Prisma ORM with `@prisma/adapter-pg` and PostgreSQL.
- **Model & Field Naming**:
  - Prisma models: `PascalCase` singular (`User`, `Playlist`, `StudySession`).
  - Database tables: `snake_case` plural via `@@map("users")`, `@@map("study_sessions")`.
  - Columns: `camelCase` in Prisma, `snake_case` in PostgreSQL via `@map(...)` where multi-word.
  - Primary keys: `cuid()` or `uuid()` string IDs.
  - Timestamps: Every mutable model includes `createdAt` (`@default(now())`) and `updatedAt` (`@updatedAt`).
- **Indexes & Integrity**: Add composite indexes for hot multi-tenant queries (e.g., `@@index([userId, createdAt])`, `@@unique([userId, youtubePlaylistId])`). Use `onDelete: Cascade` intentionally for user-owned child records.
- **Migrations**: Never edit applied migrations. Use `prisma migrate dev` in development and `prisma migrate deploy` in production.

---

## 6. API Standards

- **Route Handler Convention**: Located in `src/app/api/<resource>/route.ts`.
- **Validation**: Every request body, query param, and route param MUST be validated with Zod before use.
- **Response Envelope**:
  - Success: `{ data: T, meta?: Record<string, unknown> }` with appropriate HTTP status (`200`, `201`, `204`).
  - Error: `{ error: { code: string, message: string, details?: unknown } }` with `400`, `401`, `403`, `404`, `409`, `429`, or `500`.
- **Idempotency & Rate Limiting**: Protect OTP requests, playlist imports, and auth endpoints with Redis-backed sliding-window rate limits.
- **No Mock Backend Replacements**: Never use mock data as a replacement for real backend functionality. Any temporary UI fixtures while wiring an endpoint must be isolated in clearly named `fixtures` files and replaced before production release.

---

## 7. Security Requirements

1. **Never hardcode secrets** in source code, tests, or client bundles.
2. **Never expose server environment variables to the browser**: Only `NEXT_PUBLIC_*` variables are safe for client components. Server secrets (`DATABASE_URL`, `REDIS_URL`, `AUTH_SESSION_SECRET`, `YOUTUBE_API_KEY`, `RESEND_API_KEY`, `CRON_SECRET`) must only be read in server-only modules (`src/lib/env.ts`).
3. **Never trust client-side authorization**: Every API Route Handler and Server Action must authenticate the session on the server and enforce resource ownership (`resource.userId === session.userId`) or `ADMIN` role checks in the service/repository layer.
4. **Authentication**: Passwordless email 6-digit OTP (hashed with cryptographic salt/SHA-256 + short expiry + attempt caps) and HTTP-only, `Secure`, `SameSite=Lax` signed session cookies backed by persisted server sessions.
5. **Admin Isolation**: `/admin` routes and `/api/admin/*` endpoints must strictly verify `user.role === "ADMIN"` server-side and record sensitive actions in `AuditLog`.
6. **Input Sanitization & Headers**: Reject invalid YouTube URLs/IDs cleanly; enforce CSP/security headers in `next.config.ts`.

---

## 8. Testing Requirements

- **Unit & Integration Tests (Vitest)**:
  - Located alongside modules (`*.test.ts` / `*.test.tsx`) or under `tests/`.
  - Required coverage for domain calculations (streak logic, study timers, playlist progress), Zod schemas, service authorization guards, and critical UI components.
- **End-to-End Tests (Playwright)**:
  - Located in `e2e/` (`*.spec.ts`).
  - Verify critical user journeys (landing page, auth flows, navigation, theme toggle, responsive mobile drawer, playlist workspace, admin gate).
- **Pre-merge Gate**: `npm run typecheck`, `npm run lint`, `npm run test`, and `npm run build` must all pass.

---

## 9. YouTube API Restrictions & Compliance

- **Server-Only Key**: `YOUTUBE_API_KEY` must ONLY be used on the server (`src/lib/youtube.ts` / playlists service). Never call YouTube Data API v3 directly from browser code.
- **Quota Conservation**:
  - YouTube Data API v3 has a strict daily quota (default 10,000 units/day).
  - Request only required `part` fields (`snippet,contentDetails`) and minimal `fields` projections.
  - Cache playlist metadata and video metadata in PostgreSQL and Redis with sensible TTLs so repeated views never re-hit Google APIs unnecessarily.
  - Track/limit playlist sync frequency per user via Redis rate limiting.
- **YouTube IFrame Player API**:
  - Load `https://www.youtube.com/iframe_api` dynamically on the client only in the learning workspace player component.
  - Never download, restream, or strip ads/branding from YouTube videos—stay strictly compliant with YouTube API Services Terms of Service.
  - Persist playback timestamps (`lastPositionSeconds`) and completion thresholds cleanly via throttled/debounced API syncs.

---

## 10. UI Design Standards

- **Design System**: Tailwind CSS v4 + `shadcn/ui` primitives + Lucide React icons + Recharts visualizations.
- **Brand Palette**:
  - **Light Mode**: Crisp white and soft neutral gray surfaces (`#F8FAFC` / `#FFFFFF`).
  - **Dark Mode**: Deep navy and charcoal foundations (`#0B1120` / `#0F172A` / `#111827`).
  - **Primary Accent**: Blue (`#2563EB` light / `#3B82F6` dark).
  - **Positive Progress**: Emerald/Green (`#10B981` / `#16A34A`).
  - **Secondary Text & Borders**: Neutral slate grays with WCAG AA contrast.
- **Theme Persistence**: Complete light/dark theme switcher persisted via `localStorage` and cookie/class strategy without flash of unstyled content.
- **States & Accessibility**:
  - Every data view must handle loading (skeletons), empty states (helpful CTA), and error states.
  - No dead buttons or broken routes.
  - All form inputs must have associated `<label>` elements, keyboard navigation, and visible focus rings.
  - Responsive across Desktop, Tablet, and Mobile (navigation drawer on mobile, vertically stacked 3-column learning workspace on smaller screens).

---

## 11. Environment Variable Handling

- All environment variables are validated and typed centrally in `src/lib/env.ts` using Zod.
- Do not scatter `process.env.*` across components or arbitrary files; import validated config from `@/lib/env`.
- Keep `.env.example` synchronized whenever a new environment variable is introduced.
- Build-time safety: Allow safe build/static generation when runtime secrets are only required in dynamic server handlers, while failing fast at runtime when a required service (DB, Redis, YouTube API, Resend) is invoked without configuration.

---

## 12. Architectural Decisions Log

- **ADR-001 (Modular Monolith)**: Next.js App Router + separated domain modules under `src/modules/` avoids distributed-systems overhead while keeping clean service/repository boundaries.
- **ADR-002 (Prisma 7 + `pg` Adapter)**: Uses Prisma 7 with `@prisma/adapter-pg` and `prisma.config.ts` for explicit PostgreSQL pooling and type-safe queries.
- **ADR-003 (Passwordless Email OTP + Server Sessions)**: Uses 6-digit email OTP via Resend + Redis rate limiting + HTTP-only signed session cookies backed by Prisma `Session` records for strong security without OAuth lock-in.
- **ADR-004 (Native Fetch + Zod for YouTube Data API v3)**: Avoids bundling the massive `googleapis` package in Next.js server builds while providing strict schema validation and predictable quota control.
