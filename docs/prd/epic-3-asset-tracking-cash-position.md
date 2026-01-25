# Epic 3: Asset Tracking & Cash Position
Add asset tracking and a unified cash position to reflect the full financial picture.

## Story 3.1 Asset Management
As a user,
I want to add and manage assets with current values,
so that my cash position includes assets.

Acceptance Criteria
1. Assets list displays existing assets with name and value.
2. User can add, edit, and delete assets.
3. Asset changes persist after app restart.

Prerequisite: Story 1.2

## Story 3.2 Cash Position Calculation
As a user,
I want to see a unified cash position on the home screen,
so that I understand my overall financial state at a glance.

Acceptance Criteria
1. Home screen displays totals for income, expenses, and assets.
2. Cash position is calculated as total income minus total expenses plus total asset values.
3. Cash position updates when entries or assets change.

Prerequisite: Stories 2.2, 2.3, 3.1
