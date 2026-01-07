# Project 01: Dashboard Performance Remediation

## Context

You've joined a Series B fintech startup as a Senior Frontend Engineer. The analytics dashboard is a critical internal tool used by the Customer Success team to monitor user behavior and flag churn risks.

**The Problem:** Three P1 tickets landed last sprint:
- "Dashboard freezes when I type in search" (CS team lead)
- "Switching themes takes 2+ seconds" (VP of Product, demoing to investors)
- "Page becomes unresponsive after 10 minutes of use" (memory leak suspected)

The original developer left the company. You've inherited this codebase with no documentation.

**Business Impact:**
- CS team productivity down ~20% due to UI lag
- Risk of embarrassment in investor demos
- Team morale affected ("why is our own product slow?")

## Constraints

These constraints reflect real-world limitations you'd face:

| Constraint | Rationale |
|------------|-----------|
| **No full rewrite** | Sprint deadline is 1 week; must ship incremental fixes |
| **Preserve API surface** | Three other internal tools consume `useDashboard()` hook |
| **No new dependencies** | Security review backlog is 6 weeks; can't add new packages |
| **Must explain changes** | Tech lead requires PR description with perf before/after metrics |

## Your Task

1. **Diagnose** - Profile the application, identify root causes (not just symptoms)
2. **Prioritize** - Which fixes give the highest impact for lowest risk?
3. **Fix** - Implement changes that respect the constraints above
4. **Document** - Write a brief technical summary explaining your approach

### Deliverables

- [ ] Fixed codebase with all P1 issues resolved
- [ ] `SOLUTION.md` - Your technical write-up (see template below)
- [ ] Performance metrics: before/after re-render counts

## Technical Requirements

### Must Fix (P1)
- Search input lag: < 16ms response time (60fps)
- Theme toggle: instant visual feedback
- No observable memory growth over 30-minute session

### Should Achieve (P2)
- Clicking activity item should not re-render sibling items
- `UserStats` should only re-render when stats data changes

### Nice to Have (P3)
- Reduce total bundle size impact of fixes
- Add performance monitoring hooks for future debugging

## Solution Template

Create a `SOLUTION.md` file with this structure:

```markdown
# Performance Remediation - Technical Summary

## Root Cause Analysis
[What were the actual problems? Not "missing React.memo" but "why was the component re-rendering in the first place?"]

## Changes Made

### Change 1: [Name]
- **Problem**: [What user-facing issue did this solve?]
- **Solution**: [What did you do?]
- **Why this approach**: [Why not alternatives?]
- **Trade-off**: [What did you sacrifice, if anything?]

### Change 2: ...

## Performance Results
| Metric | Before | After |
|--------|--------|-------|
| Search keystroke re-renders | X | Y |
| Theme toggle re-renders | X | Y |
| Memory after 30 min | X MB | Y MB |

## What I Would Do Differently in Production
[Scaling considerations, monitoring, architectural changes if time allowed]

## Technical Debt Introduced
[Any shortcuts taken that should be addressed later]
```

## Getting Started

```bash
npm install
npm run dev
```

Open React DevTools → Profiler → Enable "Highlight updates when components render"

## Evaluation Criteria

Your solution will be reviewed as if this were a real PR:

| Criteria | What I'm Looking For |
|----------|---------------------|
| **Diagnosis Quality** | Did you find root causes or just apply mechanical fixes? |
| **Judgment** | Did you prioritize high-impact, low-risk changes? |
| **Constraint Awareness** | Did you respect the "no new deps" and "preserve API" rules? |
| **Trade-off Articulation** | Can you explain what you sacrificed for what you gained? |
| **Production Thinking** | Did you consider monitoring, debugging, team handoff? |

## Anti-Patterns to Avoid

These are red flags in a senior engineer's PR:

- Wrapping everything in `React.memo` without profiling first
- Adding `useMemo`/`useCallback` to every function "just in case"
- Optimizing before measuring
- Breaking the public API surface
- Solutions that require "trust me, it's faster" without metrics

## Time Expectation

A senior engineer should complete this in **60-90 minutes**.

If you're spending significantly longer, step back and ask: "Am I over-engineering this?"

---

## Hints (Open Only If Stuck)

<details>
<summary>Hint 1: Where to Start</summary>

Don't start coding. Start with React DevTools Profiler.

Record a profile while:
1. Typing in the search box
2. Toggling the theme
3. Clicking different activity items

The flame graph will tell you exactly which components are re-rendering and why.
</details>

<details>
<summary>Hint 2: The Context Problem</summary>

The dashboard uses a single context for all state. This is a common pattern that becomes problematic at scale.

Question to ask: "Does the ThemeToggle really need to know about searchQuery?"

Consider: What's the minimum change to fix this without rewriting the entire state layer?
</details>

<details>
<summary>Hint 3: Reference Equality</summary>

In JavaScript, `{} !== {}`. Every render creates new objects.

Look at what's being passed as props to child components. Are those references stable?
</details>

<details>
<summary>Hint 4: The Expensive Calculation</summary>

There's a deliberately expensive computation in `UserStats`. But the fix isn't just "add useMemo."

The senior question is: "Should this calculation happen on the client at all? What would I recommend in a real codebase?"
</details>
