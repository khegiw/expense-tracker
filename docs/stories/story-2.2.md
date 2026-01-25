# Story 2.2: Expense Entry

## Epic
Epic 2: Daily Logging Workflows

## User Story
As a user,
I want to log an expense with amount, date, category/pocket, and optional note,
so that I can track spending.

## Acceptance Criteria
1. Expense entry form captures amount, date, category/pocket, and optional note.
2. Required fields are validated before saving.
3. Saved expenses appear in an expense list view.
4. Expense entries persist after app restart.

## Prerequisites
Story 2.1 (Categories/Pockets Management)

## Implementation Tasks

| # | Task | Files | Description | Status |
|---|------|-------|-------------|--------|
| 2.2.1 | Create Input component | `components/ui/Input.tsx` | Base text input with label | [x] |
| 2.2.2 | Create AmountInput component | `components/ui/AmountInput.tsx` | Numeric input with formatting | [x] |
| 2.2.3 | Create DatePicker component | `components/ui/DatePicker.tsx` | Date selection wrapper | [x] |
| 2.2.4 | Create Button component | `components/ui/Button.tsx` | Primary/secondary variants | [x] |
| 2.2.5 | Create ExpenseForm component | `components/forms/ExpenseForm.tsx` | Full form with validation | [x] |
| 2.2.6 | Create Add expense screen | `app/add/expense.tsx` | Form screen with save action | [x] |
| 2.2.7 | Add quick action from Home | Update `app/(tabs)/index.tsx` | Button to add expense | [x] |

## Form Fields
| Field | Type | Required | Validation |
|-------|------|----------|------------|
| Amount | number | Yes | > 0 |
| Date | date | Yes | Valid date |
| Category | select | Yes | Must select one |
| Notes | text | No | Max 500 chars |

## UI Flow
1. User taps "Add Expense" on Home screen
2. Navigate to Add Expense screen
3. User fills form fields
4. Tap Save → validate → save to DB → navigate back
5. Expense appears in list

## Definition of Done
- [x] Add Expense button visible on Home screen
- [x] Form displays all required fields
- [x] Amount input only accepts numeric values
- [x] Date picker defaults to today
- [x] Category picker shows all available categories
- [x] Save validates required fields
- [x] Save shows error if validation fails
- [x] Successful save returns to previous screen
- [x] New expense appears in store/list

## Dev Agent Record

### Agent Model Used
claude-sonnet-4-5

### Completion Notes
- All 7 implementation tasks completed
- ESLint passes with no errors
- Reusable UI components created (Input, AmountInput, DatePicker, Button)
- Full expense entry form with validation
- Category selection via button grid
- Integration with existing expense service and store

### File List
- `components/ui/Input.tsx` - Base input component
- `components/ui/AmountInput.tsx` - Currency input
- `components/ui/DatePicker.tsx` - Date picker
- `components/ui/Button.tsx` - Button variants
- `components/forms/ExpenseForm.tsx` - Expense form
- `app/add/expense.tsx` - Add expense screen
- `app/(tabs)/index.tsx` - Updated with add button

### Status
Ready for Review
