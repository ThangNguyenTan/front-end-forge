# 🛠️ Tech Stack

**Product:** FrontendForge  
**Architecture:** Monorepo, full-stack Next.js

---

## Overview

```
┌─────────────────────────────────────────┐
│              Next.js App                │
│    (App Router + Server Components)     │
├──────────────┬──────────────────────────┤
│   Frontend   │       Backend (API)      │
│  Tailwind    │   Next.js Route Handlers │
│  Monaco Ed.  │   Supabase (DB + Auth)   │
│  Sandpack    │   Stripe (Payments)      │
│              │   Claude API (AI)        │
└──────────────┴──────────────────────────┘
```

---

## Frontend

### Framework
- **Next.js 14+** — App Router, Server Components, streaming
- **TypeScript** — strict mode enabled

### Styling
- **Tailwind CSS** — utility-first styling
- **shadcn/ui** — accessible component primitives
- **Framer Motion** — animations (dashboard, transitions)

### Code Editor
- **Monaco Editor** (`@monaco-editor/react`) — VS Code-quality editing experience
- Syntax highlighting for HTML, CSS, JS, JSX, TSX
- Custom themes (dark/light)

### Code Preview / Sandboxing
- **Sandpack** (`@codesandbox/sandpack-react`) — live preview with sandboxed execution
- Supports React, Vue, Vanilla JS out of the box
- Zero security risk — runs in isolated iframe

### State Management
- **Zustand** — lightweight global state (user session, challenge state)
- **TanStack Query** — server state, caching, background refetching

### Forms & Validation
- **React Hook Form** + **Zod** — type-safe form handling

---

## Backend

### API Layer
- **Next.js Route Handlers** — REST API endpoints
- **Zod** — request validation

### Database
- **Supabase (PostgreSQL)** — primary database
  - Row-level security (RLS) for multi-tenant data
  - Realtime subscriptions for live features
  - Built-in storage for assets

### Authentication
- **Supabase Auth** — email/password + GitHub OAuth
- Session management via cookies (server components compatible)

### Payments
- **Stripe** — subscriptions, one-time payments, customer portal
- Webhooks for subscription lifecycle events

### AI Integration
- **Claude API** (`claude-sonnet-4-20250514`) — AI feedback on submissions
- Prompt includes: challenge brief, user's code, expected output
- Response parsed into structured feedback object

### Email
- **Resend** — transactional emails (welcome, streak reminders, results)

---

## Infrastructure

### Hosting
- **Vercel** — Next.js deployment, edge functions, analytics

### CDN & Assets
- **Vercel Edge Network** — static assets
- **Supabase Storage** — challenge images, Figma specs

### Monitoring
- **Vercel Analytics** — web vitals, real user monitoring
- **Sentry** — error tracking (frontend + backend)
- **PostHog** — product analytics, feature flags, session replay

---

## Development Tooling

### Monorepo
- **pnpm workspaces** — package management
- **Turborepo** — build caching and task orchestration

### Code Quality
- **ESLint** — linting (eslint-config-next + custom rules)
- **Prettier** — code formatting
- **Husky** + **lint-staged** — pre-commit hooks

### Testing
- **Vitest** — unit tests
- **Playwright** — E2E tests (critical user flows)
- **Testing Library** — component tests

### CI/CD
- **GitHub Actions** — lint, test, build on every PR
- **Vercel** — preview deployments per PR, auto-deploy on merge to main

---

## Database Schema (Core Tables)

```sql
users
  id, email, name, avatar_url, plan, created_at

challenges
  id, title, type, difficulty, tags[], brief, 
  starter_code, solution_code, expected_output, hints[]

submissions
  id, user_id, challenge_id, code, score, 
  feedback_json, passed, time_taken_sec, created_at

simulation_sessions
  id, user_id, duration_min, challenges[], 
  total_score, completed_at

user_progress
  user_id, challenge_id, status, best_score, attempts, last_attempted_at

skill_scores
  user_id, skill (css|react|a11y|perf|ts), score, updated_at
```

---

## Environment Variables

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Anthropic
ANTHROPIC_API_KEY=

# Stripe
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=

# Resend
RESEND_API_KEY=

# App
NEXT_PUBLIC_APP_URL=
```

---

## Third-Party Services Summary

| Service | Purpose | Cost Model |
|---|---|---|
| Vercel | Hosting + CDN | Free → Pro $20/mo |
| Supabase | DB + Auth + Storage | Free → Pro $25/mo |
| Stripe | Payments | 2.9% + 30¢ per transaction |
| Anthropic | AI feedback | ~$0.003 per submission |
| Resend | Email | Free up to 3k/mo |
| Sentry | Error tracking | Free up to 5k errors/mo |
| PostHog | Analytics | Free up to 1M events/mo |
