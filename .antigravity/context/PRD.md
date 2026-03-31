# 📋 Product Requirements Document (PRD)

**Product:** FrontendForge  
**Version:** 1.0 MVP  
**Last Updated:** March 2026

---

## 1. Problem Statement

Front-end developers preparing for interviews have no dedicated platform to practice the actual skills tested in interviews — building UI components, debugging CSS layouts, fixing accessibility issues, and optimizing Web Vitals. Existing platforms (LeetCode, Frontend Mentor) either focus on algorithms or provide no feedback mechanism.

---

## 2. Goals

### Business Goals
- Reach 1,000 paying subscribers within 6 months of launch
- Achieve $15,000 MRR by end of year 1
- Partner with 3 bootcamps for white-label licensing

### User Goals
- Feel genuinely prepared for front-end interviews
- Understand their weak areas through data
- Practice under realistic interview conditions

---

## 3. User Personas

### Persona 1 — "Junior Jamie"
- 1 year of experience, bootcamp grad
- Applying to their first real dev job
- Needs: structured path, lots of feedback, encouragement

### Persona 2 — "Switching Sam"
- 3 years experience, wants to move to a top-tier company
- Already knows React but shaky on performance + a11y
- Needs: targeted practice, harder challenges, simulation mode

### Persona 3 — "Returning Riya"
- 5 years experience, took 2 years off
- Needs to refresh skills and rebuild confidence
- Needs: breadth of challenges, up-to-date content

---

## 4. Features (MVP Scope)

### 4.1 Challenge Library
- Minimum 30 challenges at launch across 5 types
- Each challenge has: brief, starter code, expected output, hints, solution
- Difficulty levels: Easy / Medium / Hard
- Tags: React, CSS, a11y, Performance, TypeScript, HTML

**Challenge Types:**
1. **Build It** — Recreate a UI from a Figma-style spec
2. **Debug It** — Find and fix broken code
3. **Optimize It** — Improve performance metrics
4. **Code Review** — Identify issues in given code
5. **Live Coding** — Timed open-ended prompt

### 4.2 In-Browser IDE
- Monaco Editor (same as VS Code)
- File tabs: HTML, CSS, JS/JSX
- Live preview pane (sandboxed iframe)
- Console output panel
- Auto-save every 30 seconds
- Hint system (3 hints per challenge, logged)

### 4.3 Auto-Grader
- DOM structure checks (correct elements, hierarchy)
- Visual diff against expected output (screenshot comparison)
- Accessibility checks (WCAG AA via axe-core)
- Performance budget checks (optional per challenge)
- Pass/Fail per criterion with explanations

### 4.4 AI Feedback (Claude API)
- Triggered after submission
- Reviews: code quality, best practices, performance, a11y, readability
- Gives a score out of 100 with breakdown
- Suggests specific improvements with code snippets
- Pro feature — not available on Free tier

### 4.5 Interview Simulation Mode
- User selects duration: 30 / 45 / 60 minutes
- Random challenge mix based on their weak areas
- Countdown timer visible
- No hints during simulation
- Post-session report: score, time per challenge, skill breakdown

### 4.6 User Dashboard
- Overall "Interview Ready" score (0–100)
- Skill heatmap: CSS / React / a11y / Performance / TypeScript
- Challenges completed, streak, total time practiced
- Recent activity feed
- Recommended next challenges

### 4.7 Auth & Accounts
- Email/password and GitHub OAuth
- Profile: name, target role, target companies
- Saved solutions and notes per challenge

### 4.8 Payments
- Stripe integration
- Free, Pro, and Teams plans
- Lifetime deal at launch for early adopters

---

## 5. Out of Scope (MVP)

- Mobile app
- Video recording of sessions
- Live peer-to-peer mock interviews
- Company-specific question packs
- Community forum (Phase 2)

---

## 6. Success Metrics

| Metric | Target (Month 3) |
|---|---|
| Registered users | 2,000 |
| Paying subscribers | 200 |
| Challenges completed/day | 500 |
| Avg session length | 25 min |
| Free → Pro conversion | 10% |
| NPS score | 50+ |

---

## 7. Non-Functional Requirements

- Page load < 2s
- Editor input latency < 50ms
- Preview re-render < 500ms after code change
- 99.9% uptime SLA
- GDPR compliant (EU users)
- WCAG AA compliant (eat our own dog food)

---

## 8. Risks & Mitigations

| Risk | Likelihood | Mitigation |
|---|---|---|
| Content creation bottleneck | High | Build challenge authoring tool early |
| Sandboxing security issues | Medium | Use StackBlitz WebContainers or Sandpack |
| AI feedback costs too high | Medium | Cache responses, limit free tier calls |
| Low SEO traffic | Medium | Target long-tail "frontend interview" keywords |
| GreatFrontEnd copies features | Low | Move fast, build community moat |
