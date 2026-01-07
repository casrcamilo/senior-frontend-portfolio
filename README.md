# Senior Frontend Engineering Portfolio

A collection of production-grade projects demonstrating senior-level React expertise. Each project addresses a real-world engineering challenge with explicit trade-off analysis, architectural reasoning, and interview-ready documentation.

## Philosophy

This portfolio is **not a tutorial collection**. Each project represents a realistic engineering scenario:

- **Ambiguous requirements** that require judgment calls
- **Constraints** that force trade-offs (time, backwards compatibility, team skill)
- **Documentation** that explains *why*, not just *what*
- **Code reviews** that evaluate engineering maturity, not just correctness

## Projects

| # | Project | Real-World Scenario | Stack | Status |
|---|---------|---------------------|-------|--------|
| 01 | [Dashboard Performance](./01-dashboard-performance/) | Inherited codebase with P1 performance tickets | Vite + React 18 + TypeScript | Active |
| 02 | Compound Components | Design system component with 15+ consumer teams | Next.js 14 + Tailwind | Planned |
| 03 | Virtualized Data Grid | 500k row financial data table with real-time updates | Webpack 5 + CSS Modules | Planned |
| 04 | Testing Strategy | Legacy codebase with 12% coverage, need to reach 80% | Vite + Vitest + MSW + Playwright | Planned |
| 05 | State Architecture | Multi-tab sync with offline support | React 18 + Zustand + IndexedDB | Planned |
| 06 | AI Chat Interface | Streaming LLM responses with error recovery | Next.js 14 + Server Actions + MUI | Planned |

## What Makes This Senior-Level

### 1. Decision Documentation
Every project includes an `ARCHITECTURE.md` explaining:
- Problem context and business impact
- Alternatives considered and why they were rejected
- Trade-offs explicitly stated (what we optimize for vs. what we sacrifice)

### 2. Production Constraints
Projects include realistic limitations:
- "Cannot refactor the data layer - other teams depend on it"
- "Must maintain IE11 support for enterprise clients"
- "Bundle size budget: 150KB gzipped"
- "P95 latency target: 100ms"

### 3. Code Review Readiness
Solutions are structured for technical interview discussions:
- Clear reasoning for each architectural choice
- Awareness of scaling implications
- Honest assessment of technical debt

## Evaluation Criteria

Each project is self-evaluated against senior engineering competencies:

| Competency | What It Demonstrates |
|------------|---------------------|
| **Judgment** | Choosing the right solution, not the clever one |
| **Trade-off Analysis** | Explicit about what's sacrificed for what's gained |
| **System Thinking** | Understanding ripple effects across the codebase |
| **Communication** | Code and docs readable by the next engineer |
| **Pragmatism** | Shipping over perfection, with conscious debt tracking |

## Tech Stack Breadth

Each project intentionally uses different tools to demonstrate adaptability:

| Category | Tools Demonstrated |
|----------|-------------------|
| **Build** | Vite, Webpack 5, Next.js 14, Turbopack |
| **Styling** | Tailwind, CSS Modules, Styled Components, MUI |
| **State** | Context, Zustand, TanStack Query, Jotai |
| **Testing** | Vitest, Jest, Playwright, MSW, Testing Library |
| **Types** | TypeScript strict mode, Zod, io-ts |

## How to Use This Portfolio

**For Self-Assessment:**
1. Read the problem context in each project's README
2. Implement your solution
3. Compare against the reference solution
4. Review the `DECISIONS.md` for alternative approaches

**For Interview Prep:**
- Practice explaining trade-offs out loud
- Be ready to defend decisions with "I chose X over Y because..."
- Know what you'd do differently with more time/resources

---

*Last updated: January 2025*
