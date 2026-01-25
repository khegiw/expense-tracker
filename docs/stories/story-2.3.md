# Story 2.3: Income Entry

## Epic
Epic 2: Daily Logging Workflows

## User Story
As a user,
I want to log an income entry with amount, date, and optional note,
so that I can track inflows.

## Acceptance Criteria
1. Income entry form captures amount, date, and optional note.
2. Required fields are validated before saving.
3. Saved incomes appear in an income list view.
4. Income entries persist after app restart.

## Prerequisites
Story 1.2 (Local Data Model and Persistence)

## Implementation Tasks

| # | Task | Files | Description | Status |
|---|------|-------|-------------|--------|
| 2.3.1 | Create IncomeForm component | `components/forms/IncomeForm.tsx` | Amount, date, notes fields | [x] |
| 2.3.2 | Create Add income screen | `app/add/income.tsx` | Form screen with save action | [x] |
| 2.3.3 | Add quick action from Home | Update `app/(tabs)/index.tsx` | Button to add income | [x] |

## Form Fields
| Field | Type | Required | Validation |
|-------|------|----------|------------|
| Amount | number | Yes | > 0 |
| Date | date | Yes | Valid date |
| Notes | text | No | Max 500 chars |

## Notes
- Reuses UI components from Story 2.2 (Input, AmountInput, DatePicker, Button)
- Simpler than ExpenseForm (no category field)
- Can be implemented in parallel with Story 2.2 after Story 1.2 is complete

## Definition of Done
- [x] Add Income button visible on Home screen
- [x] Form displays amount, date, notes fields
- [x] Amount input only accepts numeric values
- [x] Date picker defaults to today
- [x] Save validates required fields
- [x] Successful save returns to previous screen
- [x] New income appears in store/list

## Dev Agent Record

### Agent Model Used
claude-sonnet-4-5

### Completion Notes
- All 3 implementation tasks completed
- TypeScript compilation passes
- ESLint passes with no errors
- Reused UI components from Story 2.2 (AmountInput, DatePicker, Input, Button)
- Simpler form than ExpenseForm (no category selection)
- Integration with existing income service and store

### File List
- `components/forms/IncomeForm.tsx` - Income form component
- `app/add/income.tsx` - Add income screen
- `app/(tabs)/index.tsx` - Updated with income add button

### Status
Ready for Review
