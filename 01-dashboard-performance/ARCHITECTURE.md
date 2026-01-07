# Dashboard Architecture (Legacy Documentation)

> **Note:** This documentation was written by the previous developer before they left.
> Some details may be outdated.

## Overview

The Analytics Dashboard provides real-time visibility into user metrics for the Customer Success team. It's a single-page React application that polls data from our internal API.

## Component Structure

```
App
└── DashboardProvider (context)
    └── Dashboard
        ├── Header
        │   ├── SearchBox
        │   └── ThemeToggle
        ├── UserStats
        └── ActivityFeed
            └── ActivityItem (×n)
```

## State Management

We use React Context for global state. All dashboard state lives in `DashboardContext`:

- `theme` - light/dark mode preference
- `searchQuery` - current search filter
- `selectedActivityId` - currently selected activity
- `activities` - list of recent activities
- `userStats` - aggregated user metrics

### Why Context?

I chose Context over Redux because:
1. Simpler mental model for the team
2. No additional dependencies
3. Good enough for our scale

> TODO: Consider splitting contexts if performance becomes an issue

## Known Issues

1. **Search feels sluggish** - Might need debouncing? Haven't had time to investigate.

2. **Theme toggle delay** - Users report 1-2s delay when switching themes. Not sure why - the state update should be instant.

3. **Memory warnings in dev** - Chrome DevTools occasionally shows memory warnings after long sessions. Probably just dev mode overhead.

## Data Flow

```
User Action → Context Update → All Consumers Re-render → UI Update
```

This is intentional - React handles optimization automatically with its virtual DOM diffing.

## API Integration

Currently using mock data in `DashboardContext`. Real API integration planned for Q2.

## Styling

Inline styles for simplicity. Component-scoped, no CSS conflicts.

> Future: Consider CSS-in-JS solution when we have more components.

## Testing

No tests yet. Will add before launch.

---

*Last updated: 3 months ago*
*Author: [Previous Developer - no longer with company]*
