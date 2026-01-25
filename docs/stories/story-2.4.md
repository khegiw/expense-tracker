# Story 2.4: Manage Entries

## Epic
Epic 2: Daily Logging Workflows

## User Story
As a user,
I want to view and edit or delete my income and expense entries,
so that I can correct mistakes over time.

## Acceptance Criteria
1. List views show recent income and expense entries with amount and date.
2. User can edit an entry and changes persist.
3. User can delete an entry and it is removed from the list.
4. Entry updates are reflected in stored data.

## Prerequisites
Stories 2.2 (Expense Entry) and 2.3 (Income Entry)

## Implementation Tasks

| # | Task | Files | Description | Status |
|---|------|-------|-------------|--------|
| 2.4.1 | Create EntryItem component | `components/lists/EntryItem.tsx` | Row showing amount, date, category | [x] |
| 2.4.2 | Create EntryList component | `components/lists/EntryList.tsx` | Combined income/expense list | [x] |
| 2.4.3 | Create formatters utility | `utils/formatters.ts` | Currency and date formatting | [x] |
| 2.4.4 | Update Entries screen | `app/(tabs)/entries.tsx` | List with filter tabs | [x] |
| 2.4.5 | Create Edit expense screen | `app/edit/expense/[id].tsx` | Edit/delete expense | [x] |
| 2.4.6 | Create Edit income screen | `app/edit/income/[id].tsx` | Edit/delete income | [x] |

## UI Design
- Entries tab shows combined list of income and expenses
- Each entry shows: type icon, amount, date, category (if expense)
- Tap entry → navigate to edit screen
- Edit screen pre-fills form with existing data
- Delete button with confirmation dialog

## Formatters Needed
```typescript
formatCurrency(amount: number): string  // $1,234.56
formatDate(timestamp: number): string   // Jan 15, 2026
formatRelativeDate(timestamp: number): string  // Today, Yesterday, Jan 15
```

## Definition of Done
- [x] Entries tab shows all income and expenses
- [x] Entries sorted by date (newest first)
- [x] Entry type (income/expense) is visually distinguished
- [x] Tapping entry navigates to edit screen
- [x] Edit screen loads existing entry data
- [x] Can modify and save changes
- [x] Can delete entry with confirmation
- [x] Deleted entries removed from list immediately
- [x] Currency formatting applied to amounts
- [x] Date formatting applied to dates

## Dev Agent Record

### Agent Model Used
claude-sonnet-4-5

### Completion Notes
- All 6 implementation tasks completed
- TypeScript compilation passes
- ESLint passes with no errors
- Formatters utility created for currency and dates
- Combined entry list with filtering (All/Income/Expenses)
- Visual distinction between income (green, up arrow) and expense (red, down arrow)
- Edit screens pre-populate with existing data
- Delete confirmation dialogs
- Forms updated to support both create and edit modes

### File List
- `components/lists/EntryItem.tsx` - Entry row component
- `components/lists/EntryList.tsx` - Combined entry list
- `utils/formatters.ts` - Currency and date formatters
- `app/(tabs)/entries.tsx` - Entries screen with filters
- `app/edit/expense/[id].tsx` - Edit expense screen
- `app/edit/income/[id].tsx` - Edit income screen
- `components/forms/ExpenseForm.tsx` - Updated for edit mode
- `components/forms/IncomeForm.tsx` - Updated for edit mode

### Status
Ready for Review
