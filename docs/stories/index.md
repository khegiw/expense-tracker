# Story Index

## Overview

| Epic | Stories | Tasks | Status |
|------|---------|-------|--------|
| Epic 1: Foundation & Core Data Model | 2 | 20 | Not Started |
| Epic 2: Daily Logging Workflows | 4 | 22 | Not Started |
| Epic 3: Asset Tracking & Cash Position | 2 | 12 | Not Started |
| Epic 4: Optional Summaries Screen | 1 | 7 | Not Started |
| **Total** | **9** | **61** | |

## Implementation Order

```mermaid
graph LR
    S1.1[1.1 App Shell] --> S1.2[1.2 Data Model]
    S1.2 --> S2.1[2.1 Categories]
    S1.2 --> S2.3[2.3 Income]
    S1.2 --> S3.1[3.1 Assets]
    S2.1 --> S2.2[2.2 Expenses]
    S2.2 --> S2.4[2.4 Manage Entries]
    S2.3 --> S2.4
    S2.2 --> S3.2[3.2 Cash Position]
    S2.3 --> S3.2
    S3.1 --> S3.2
    S2.2 --> S4.1[4.1 Summary]
    S2.3 --> S4.1
```

## Epic 1: Foundation & Core Data Model

| Story | Title | Tasks | Prerequisites |
|-------|-------|-------|---------------|
| [1.1](./story-1.1.md) | App Shell and Navigation | 10 | None |
| [1.2](./story-1.2.md) | Local Data Model and Persistence | 10 | 1.1 |

## Epic 2: Daily Logging Workflows

| Story | Title | Tasks | Prerequisites |
|-------|-------|-------|---------------|
| [2.1](./story-2.1.md) | Categories/Pockets Management | 6 | 1.2 |
| [2.2](./story-2.2.md) | Expense Entry | 7 | 2.1 |
| [2.3](./story-2.3.md) | Income Entry | 3 | 1.2 |
| [2.4](./story-2.4.md) | Manage Entries | 6 | 2.2, 2.3 |

## Epic 3: Asset Tracking & Cash Position

| Story | Title | Tasks | Prerequisites |
|-------|-------|-------|---------------|
| [3.1](./story-3.1.md) | Asset Management | 6 | 1.2 |
| [3.2](./story-3.2.md) | Cash Position Calculation | 6 | 2.2, 2.3, 3.1 |

## Epic 4: Optional Summaries Screen

| Story | Title | Tasks | Prerequisites |
|-------|-------|-------|---------------|
| [4.1](./story-4.1.md) | Summary Screen | 7 | 2.2, 2.3 |

## Parallel Work Opportunities

These stories can be worked on simultaneously:
- After 1.2: Stories 2.1, 2.3, and 3.1 (no dependencies on each other)
- After 2.2 + 2.3: Stories 2.4 and 4.1 (no dependencies on each other)
