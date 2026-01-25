# Epic 2: Daily Logging Workflows
Deliver the primary daily logging flows and category management so the user can record income and expenses efficiently.

## Story 2.1 Categories/Pockets Management
As a user,
I want to create and manage categories/pockets,
so that I can organize expenses in a way that matches my needs.

Acceptance Criteria
1. Categories/Pockets list displays existing items.
2. User can add a category/pocket with a name.
3. User can edit and delete a category/pocket.
4. Categories/pockets persist and are available to expense entry selection.

Prerequisite: Story 1.2

## Story 2.2 Expense Entry
As a user,
I want to log an expense with amount, date, category/pocket, and optional note,
so that I can track spending.

Acceptance Criteria
1. Expense entry form captures amount, date, category/pocket, and optional note.
2. Required fields are validated before saving.
3. Saved expenses appear in an expense list view.
4. Expense entries persist after app restart.

Prerequisite: Story 2.1

## Story 2.3 Income Entry
As a user,
I want to log an income entry with amount, date, and optional note,
so that I can track inflows.

Acceptance Criteria
1. Income entry form captures amount, date, and optional note.
2. Required fields are validated before saving.
3. Saved incomes appear in an income list view.
4. Income entries persist after app restart.

Prerequisite: Story 1.2

## Story 2.4 Manage Entries
As a user,
I want to view and edit or delete my income and expense entries,
so that I can correct mistakes over time.

Acceptance Criteria
1. List views show recent income and expense entries with amount and date.
2. User can edit an entry and changes persist.
3. User can delete an entry and it is removed from the list.
4. Entry updates are reflected in stored data.

Prerequisite: Stories 2.2 and 2.3
