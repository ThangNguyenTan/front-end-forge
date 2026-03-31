# 🧩 Challenge Specification Guide

**Product:** FrontendForge

---

## Challenge Types

### 1. Build It
Recreate a UI component or layout from a visual spec.

**Format:**
- Figma-style reference image provided
- Starter code: empty HTML/CSS/JSX file
- Graded on: visual match, semantic HTML, accessibility, code quality

**Example Challenges:**
- Build a responsive navigation bar with mobile hamburger menu
- Create a product card component with hover state and badge
- Build a multi-step form with progress indicator
- Recreate a data table with sortable columns
- Build a toast notification system

---

### 2. Debug It
Find and fix bugs in broken code.

**Format:**
- Pre-written code with intentional bugs
- Description of what it should do
- Graded on: all bugs found, no regressions introduced, clean fix

**Example Challenges:**
- Fix a React component that re-renders infinitely
- Repair a broken CSS flexbox layout that overflows on mobile
- Fix a form that fails to submit due to event propagation issues
- Debug a custom hook that causes stale closure problems
- Fix a z-index stacking context issue in a modal

---

### 3. Optimize It
Improve performance of a working but slow page or component.

**Format:**
- Working code with performance issues
- Target metrics provided (e.g., reduce bundle size by 30%, fix CLS)
- Graded on: before/after metrics, no functionality broken

**Example Challenges:**
- Reduce Largest Contentful Paint on a hero image component
- Fix Cumulative Layout Shift caused by dynamic content
- Memoize a React component tree to eliminate unnecessary re-renders
- Lazy load below-the-fold components
- Reduce bundle size by replacing a heavy date library

---

### 4. Code Review
Read a piece of code and identify issues.

**Format:**
- Code snippet presented (no editor needed)
- User submits a written review with issues found
- Graded on: number of real issues identified, false positives penalized
- AI compares answer to official issue list

**Example Challenges:**
- Review a React component for a11y violations
- Spot security issues in a form handling function
- Find performance anti-patterns in a useEffect chain
- Identify CSS specificity problems in a stylesheet
- Review TypeScript types for correctness and completeness

---

### 5. Live Coding
Timed open-ended challenge simulating a real interview.

**Format:**
- 30-minute timer
- Prompt like a real interviewer would give
- Full IDE available
- No hints
- AI evaluates final submission holistically

**Example Challenges:**
- Build an autocomplete search input from scratch
- Implement an infinite scroll list
- Create a drag-and-drop kanban board
- Build a color picker component
- Implement client-side routing without a library

---

## Challenge Authoring Template

Each challenge is stored as a JSON object:

```json
{
  "id": "build-001",
  "title": "Responsive Navigation Bar",
  "type": "build",
  "difficulty": "medium",
  "tags": ["CSS", "HTML", "Responsive", "a11y"],
  "estimatedMinutes": 20,
  "brief": "Build a navigation bar that collapses to a hamburger menu on mobile screens...",
  "referenceImageUrl": "/challenges/build-001/reference.png",
  "starterCode": {
    "html": "<!-- Your HTML here -->",
    "css": "/* Your CSS here */",
    "js": "// Your JS here"
  },
  "solutionCode": {
    "html": "...",
    "css": "...",
    "js": "..."
  },
  "hints": [
    "Consider using a checkbox hack or JS to toggle the menu",
    "Use aria-expanded and aria-controls for accessibility",
    "The breakpoint should be at 768px"
  ],
  "gradingCriteria": [
    { "id": "renders-links", "description": "Nav links are visible on desktop", "points": 10 },
    { "id": "hamburger-visible", "description": "Hamburger icon visible on mobile", "points": 10 },
    { "id": "menu-toggles", "description": "Menu opens and closes on click", "points": 20 },
    { "id": "aria-attrs", "description": "aria-expanded is toggled correctly", "points": 20 },
    { "id": "keyboard-nav", "description": "Menu is keyboard navigable", "points": 20 },
    { "id": "no-overflow", "description": "No horizontal overflow on any viewport", "points": 20 }
  ]
}
```

---

## Difficulty Guidelines

| Level | Time Estimate | Skill Expected |
|---|---|---|
| Easy | 10–15 min | HTML/CSS basics, simple React |
| Medium | 20–30 min | Component patterns, hooks, responsive design |
| Hard | 30–60 min | Advanced patterns, performance, a11y mastery |

---

## Content Pipeline

1. **Draft** — Write brief, reference image, starter code
2. **Review** — Second developer checks for ambiguity
3. **Grade** — Build grading criteria and test auto-grader
4. **Solution** — Write clean reference solution with comments
5. **AI Prompt** — Write system prompt for Claude feedback on this challenge type
6. **Publish** — Add to challenge library with correct tags/difficulty
