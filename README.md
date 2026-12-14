# LearnTrack

**Learn with purpose. Track every step. Build consistency.**

LearnTrack is a commercial multi-user SaaS learning productivity platform that converts YouTube playlists into structured learning journeys. Users can import playlists, track lecture completion and resume timestamps, run timed study sessions, build daily learning habits, plan weekly study schedules, earn achievements, and analyze consistency with interactive analytics.

---

## Tech Stack

- **Framework**: Next.js (App Router), React, TypeScript (Strict Mode)
- **Styling & UI**: Tailwind CSS v4, shadcn/ui, Lucide React, Recharts
- **Validation & Forms**: Zod, React Hook Form
- **Database & ORM**: PostgreSQL, Prisma ORM (`@prisma/adapter-pg`)
- **Cache, Rate Limiting & Jobs**: Redis (`ioredis`)
- **Video Integration**: YouTube Data API v3 (server-side), YouTube IFrame Player API (client-side)
- **Email Delivery**: Resend
- **Testing & Quality**: Vitest, Testing Library, Playwright, ESLint, Prettier

---

## Project Structure

```text
src/
├── app/                # Next.js App Router pages, layouts, and API routes
├── components/         # Reusable UI primitives and feature components
├── lib/                # Infrastructure clients (env, db, redis, email, youtube, auth)
├── modules/            # Domain modules (auth, users, playlists, videos, playback, study-sessions, habits, study-planning, analytics, notifications, achievements, admin)
└── test/               # Test setup and helpers
prisma/                 # Prisma schema and migrations
e2e/                    # Playwright end-to-end tests
```

---

## Getting Started

### 1. Prerequisites

- Node.js 20+ (tested on Node 24)
- PostgreSQL 15+
- Redis 7+

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

See [`.env.example`](./.env.example) for full documentation of every variable.

### 4. Initialize the Database

```bash
npm run db:generate
npm run db:push
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Generate production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run format` | Format codebase with Prettier |
| `npm run format:check` | Check Prettier formatting |
| `npm run typecheck` | Run TypeScript strict type checking |
| `npm run test` | Run Vitest unit & component tests |
| `npm run test:e2e` | Run Playwright end-to-end tests |
| `npm run db:generate` | Generate Prisma Client |
| `npm run db:migrate` | Run Prisma dev migrations |
| `npm run db:push` | Push Prisma schema to PostgreSQL |
