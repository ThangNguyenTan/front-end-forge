# 🚀 FrontendForge — AI Starter Prompt

Copy and paste the prompt below into your AI coding assistant (Claude, Cursor, GitHub Copilot, etc.) to kickstart development.

---

## STARTER PROMPT

```
You are a senior full-stack engineer helping me build FrontendForge — a SaaS platform for front-end developers to practice real interview challenges in a browser-based IDE with AI-powered feedback.

## Project Overview
FrontendForge is a Next.js 14 (App Router) application where users:
1. Browse a library of frontend interview challenges (Build It, Debug It, Optimize It, Code Review, Live Coding)
2. Solve challenges in an in-browser IDE (Monaco Editor + Sandpack live preview)
3. Submit for auto-grading (DOM checks, axe-core a11y, visual diff)
4. Receive AI feedback powered by the Claude API
5. Track progress via a skill heatmap and "Interview Ready" score
6. Practice in Interview Simulation Mode (timed, no hints)

## Tech Stack
- Framework: Next.js 14 App Router + TypeScript (strict mode)
- Styling: Tailwind CSS + shadcn/ui
- Editor: Monaco Editor (@monaco-editor/react)
- Preview: Sandpack (@codesandbox/sandpack-react)
- Database + Auth: Supabase (PostgreSQL + Supabase Auth)
- Payments: Stripe
- AI: Anthropic Claude API (claude-sonnet-4-20250514)
- State: Zustand + TanStack Query
- Hosting: Vercel
- Email: Resend
- Analytics: PostHog

## Database Schema
Users: id, email, name, avatar_url, plan (free|pro|teams), created_at
Challenges: id, title, type, difficulty, tags[], brief, starter_code, solution_code, hints[]
Submissions: id, user_id, challenge_id, code, score, feedback_json, passed, time_taken_sec, created_at
Skill_scores: user_id, skill (css|react|a11y|perf|typescript), score, updated_at
Simulation_sessions: id, user_id, duration_min, challenges[], total_score, completed_at

## Business Model
- Free: 5 challenges/month, no AI feedback
- Pro: $15/mo — unlimited, AI feedback, simulation mode
- Teams: $49/mo — admin dashboard, analytics, white-label
- Lifetime: $199 one-time (launch only)

## What I Need You to Do First
Please scaffold the project with the following:

1. Initialize a Next.js 14 project with TypeScript, Tailwind CSS, and the App Router
2. Set up the folder structure:
   - /app (pages and layouts)
   - /components (ui, shared, challenge, dashboard)
   - /lib (supabase client, stripe, anthropic, utils)
   - /types (all TypeScript interfaces)
   - /hooks (custom React hooks)
3. Create the Supabase client setup (server + client + middleware)
4. Create TypeScript interfaces for all core entities (User, Challenge, Submission, SkillScore)
5. Build the main layout with a sidebar navigation containing:
   - Logo
   - Challenges link
   - Dashboard link
   - Simulation Mode link
   - User avatar + plan badge at the bottom
6. Build the Challenge listing page with:
   - Grid of challenge cards
   - Filter bar (type, difficulty, tags)
   - Each card shows: title, type badge, difficulty indicator, completion status

Follow these principles:
- Use Server Components by default, Client Components only when needed
- All components must be accessible (WCAG AA)
- Use TypeScript strictly — no `any` types
- Follow the shadcn/ui component patterns
- Write clean, commented code

After scaffolding, show me the folder structure and explain each major decision made.
```

---

## FOLLOW-UP PROMPTS

Use these after the initial scaffold to build feature by feature:

### Challenge IDE
```
Now build the Challenge IDE page (/app/challenges/[id]/page.tsx).
It should have a split-pane layout:
- Left: Challenge brief, hints accordion, submission button
- Right: Monaco Editor (multi-file: HTML/CSS/JS tabs) + Sandpack live preview below
The Sandpack preview should hot-reload on every code change with a 500ms debounce.
Include a "Submit" button that collects the current code and calls POST /api/submissions.
```

### Auto-Grader
```
Build the auto-grader API route at /api/submissions/grade.
It receives: challenge_id, user_id, code (html, css, js).
It should:
1. Inject the code into a headless DOM (use JSDOM)
2. Run each grading criterion check defined on the challenge
3. Run axe-core for accessibility violations
4. Return: { totalScore, criteriaResults[], a11yViolations[], passed }
```

### AI Feedback
```
Build the AI feedback feature using the Anthropic Claude API.
POST /api/submissions/[id]/feedback
It should:
1. Fetch the submission and associated challenge from Supabase
2. Call claude-sonnet-4-20250514 with a prompt that includes the challenge brief, the user's code, and grading results
3. Ask Claude to return structured JSON: { overallScore, codeQuality, accessibility, performance, bestPractices, improvements[], codeSnippets[] }
4. Store the result in submissions.feedback_json
5. Return the structured feedback to the client
Gate this behind a Pro plan check.
```

### Stripe Payments
```
Set up Stripe subscriptions for FrontendForge.
Create:
1. /api/stripe/checkout — creates a Stripe Checkout session for Pro or Teams plan
2. /api/stripe/portal — creates a customer portal session for managing subscriptions
3. /api/stripe/webhooks — handles customer.subscription.updated, customer.subscription.deleted, checkout.session.completed
4. Update the user's plan in Supabase on webhook events
5. Create a middleware check function isPro(userId) that checks the user's current plan
```

### Interview Simulation Mode
```
Build the Interview Simulation Mode.
Page: /app/simulate/page.tsx
- User selects duration (30/45/60 min) and focus areas
- On start: fetch N random challenges weighted toward user's weakest skills
- Show challenges one at a time with a global countdown timer
- No hints available during simulation
- On timer end or manual finish: show post-session report
  - Overall score, time per challenge, skill breakdown radar chart
- Save session to simulation_sessions table
```
