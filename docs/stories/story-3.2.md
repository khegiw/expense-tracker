# Story 3.2: Cash Position Calculation

## Epic
Epic 3: Asset Tracking & Cash Position

## User Story
As a user,
I want to see a unified cash position on the home screen,
so that I understand my overall financial state at a glance.

## Acceptance Criteria
1. Home screen displays totals for income, expenses, and assets.
2. Cash position is calculated as total income minus total expenses plus total asset values.
3. Cash position updates when entries or assets change.

## Prerequisites
Stories 2.2 (Expense Entry), 2.3 (Income Entry), 3.1 (Asset Management)

## Implementation Tasks

| # | Task | Files | Description | Status |
|---|------|-------|-------------|--------|
| 3.2.1 | Create selectors | `stores/selectors.ts` | Total income, expenses, assets, cash position | [x] |
| 3.2.2 | Create Card component | `components/ui/Card.tsx` | Reusable card container | [x] |
| 3.2.3 | Create CashPositionCard | `components/home/CashPositionCard.tsx` | Large cash position display | [x] |
| 3.2.4 | Create QuickActions | `components/home/QuickActions.tsx` | Add income/expense buttons | [x] |
| 3.2.5 | Create RecentEntries | `components/home/RecentEntries.tsx` | Last 5 entries preview | [x] |
| 3.2.6 | Update Home screen | `app/(tabs)/index.tsx` | Assemble all home components | [x] |

## Calculation Formula
```
Cash Position = Total Income - Total Expenses + Total Assets
```

## Selectors Needed
```typescript
useTotalIncome(): number
useTotalExpenses(): number
useTotalAssets(): number
useCashPosition(): number
useRecentEntries(limit: number): (Income | Expense)[]
```

## Home Screen Layout
```
┌─────────────────────────┐
│   Cash Position         │
│   $12,345.67           │
├─────────────────────────┤
│ Income    │ Expenses    │
│ $5,000    │ $2,500      │
├─────────────────────────┤
│ [+ Income] [+ Expense]  │
├─────────────────────────┤
│ Recent Entries          │
│ - Groceries    -$85.00  │
│ - Salary    +$3,000.00  │
│ - Gas          -$45.00  │
└─────────────────────────┘
```

## Definition of Done
- [x] Cash position displays prominently on Home screen
- [x] Income and expense totals shown separately
- [x] Quick action buttons to add income/expense
- [x] Recent entries section shows last 5 entries
- [x] Cash position updates immediately when data changes
- [x] Positive cash position styled in green
- [x] Negative cash position styled in red
- [x] Currency formatting applied to all amounts

## Dev Agent Record

### Agent Model Used
claude-sonnet-4-5

### Completion Notes
- All 6 implementation tasks completed
- TypeScript compilation passes
- ESLint passes with no errors
- Zustand selectors for computed values
- Complete Home screen redesign with cash position
- Quick action buttons for fast entry
- Recent entries preview with navigation
- Dynamic styling based on positive/negative cash position

### File List
- `stores/selectors.ts` - Computed state selectors
- `components/ui/Card.tsx` - Reusable card container
- `components/home/CashPositionCard.tsx` - Cash position display
- `components/home/QuickActions.tsx` - Add income/expense buttons
- `components/home/RecentEntries.tsx` - Recent activity preview
- `app/(tabs)/index.tsx` - Complete Home screen

### Status
Ready for Review
