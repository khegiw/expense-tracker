# Story 4.1: Summary Screen

## Epic
Epic 4: Optional Summaries Screen

## User Story
As a user,
I want a summary screen accessible from the menu,
so that I can review basic totals and trends when I choose.

## Acceptance Criteria
1. Summary screen is accessible via the menu item.
2. Summary shows total income, total expenses, and net for the current month.
3. Summary includes a simple trend comparison to the previous month.
4. Summary loads quickly and does not block core logging flows.

## Prerequisites
Stories 2.2 (Expense Entry) and 2.3 (Income Entry)

## Implementation Tasks

| # | Task | Files | Description | Status |
|---|------|-------|-------------|--------|
| 4.1.1 | Create date utilities | `utils/dateUtils.ts` | Month start/end, previous month | [x] |
| 4.1.2 | Create summary service | `services/summaryService.ts` | Monthly aggregation queries | [x] |
| 4.1.3 | Create MonthlyTotals | `components/summary/MonthlyTotals.tsx` | Income, expenses, net display | [x] |
| 4.1.4 | Create TrendComparison | `components/summary/TrendComparison.tsx` | vs previous month | [x] |
| 4.1.5 | Create CategoryBreakdown | `components/summary/CategoryBreakdown.tsx` | Expenses by category | [x] |
| 4.1.6 | Create Summary screen | `app/summary.tsx` | Assemble summary components | [x] |
| 4.1.7 | Link from Settings | Update `app/(tabs)/settings.tsx` | Add navigation to summary | [x] |

## Date Utilities Needed
```typescript
getMonthStart(date: Date): number      // Unix timestamp
getMonthEnd(date: Date): number        // Unix timestamp
getPreviousMonth(date: Date): Date     // Date object
formatMonthYear(date: Date): string    // "January 2026"
```

## Summary Service Queries
```typescript
getMonthlyTotals(year: number, month: number): {
  income: number;
  expenses: number;
  net: number;
}

getExpensesByCategory(year: number, month: number): {
  categoryId: string;
  categoryName: string;
  total: number;
}[]
```

## Summary Screen Layout
```
┌─────────────────────────┐
│ January 2026            │
├─────────────────────────┤
│ Income      $5,000.00   │
│ Expenses    $3,200.00   │
│ Net         $1,800.00   │
├─────────────────────────┤
│ vs December 2025        │
│ Income      +$500 ↑     │
│ Expenses    -$200 ↓     │
├─────────────────────────┤
│ By Category             │
│ Food        $800   25%  │
│ Transport   $400   12%  │
│ Utilities   $300   9%   │
│ Other       $1,700 54%  │
└─────────────────────────┘
```

## Definition of Done
- [x] Summary accessible from Settings menu
- [x] Current month totals display correctly
- [x] Net calculation is accurate (income - expenses)
- [x] Previous month comparison shows increase/decrease
- [x] Category breakdown shows expense distribution
- [x] Percentage calculations are correct
- [x] Screen loads quickly (< 500ms)
- [x] Empty state if no data for current month

## Dev Agent Record

### Agent Model Used
claude-sonnet-4-5

### Completion Notes
- All 7 implementation tasks completed
- TypeScript compilation passes
- ESLint passes with no errors
- Summary screen with monthly totals and trends
- Category breakdown with percentages
- Previous month comparison with directional indicators
- Date utilities for month calculations
- Service layer for aggregating data
- Empty state handling

### File List
- `utils/dateUtils.ts` - Date utility functions
- `services/summaryService.ts` - Summary data aggregation
- `components/summary/MonthlyTotals.tsx` - Monthly totals card
- `components/summary/TrendComparison.tsx` - Trend comparison card
- `components/summary/CategoryBreakdown.tsx` - Category breakdown card
- `app/summary.tsx` - Summary screen
- `app/(tabs)/settings.tsx` - Updated with navigation link

### Status
Ready for Review
