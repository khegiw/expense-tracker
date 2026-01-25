# Mobile Expense Tracker Product Requirements Document (PRD)

## Goals and Background Context

### Goals
- Establish a reliable personal cashflow tracking habit
- Maintain a single source of truth for income, assets, and expenses
- Enable quick visibility into current cash position
- Provide an optional summary screen for trend review

### Success Metrics
- User logs at least one income or expense entry per day for 7 consecutive days
- Cash position is viewable within 2 taps from app launch
- Core entry flow (add expense) completes in under 20 seconds
- User can categorize 100% of expenses using custom pockets
- App launches and displays home screen in under 2 seconds

### MVP Validation Approach
**Validation Method:**
- Dogfood the app personally for 14 days tracking all real income and expenses
- Verify daily logging habit is sustainable with current UX
- Confirm cash position accuracy against manual calculations

**Success Criteria for Moving Beyond MVP:**
- All functional requirements (FR1-FR7) implemented and working
- No data loss incidents during validation period
- Entry logging feels fast enough for daily use without friction

### Background Context
The Mobile Expense Tracker addresses the fragmented nature of personal finance tracking by unifying income, asset, and expense logging in one mobile experience. It targets a single individual who needs lightweight daily entry with flexible categories/pockets, while keeping optional summaries accessible via a separate menu item. This keeps the core workflow fast and simple while still allowing periodic review.

Existing tools often emphasize only expenses or impose rigid categories that do not match real workflows. The project focuses on a minimal MVP that captures full cashflow, reduces friction, and leaves advanced analytics or automation for later phases.

### Change Log
| Date | Version | Description | Author |
| --- | --- | --- | --- |
| 2026-01-22 | v0.1 | Initial PRD draft from Project Brief | John |
| 2026-01-24 | v0.2 | Added Success Metrics and MVP Validation Approach | John |
| 2026-01-24 | v0.3 | Added Next Steps with Architect handoff prompt | John |

## Requirements

### Functional
1. FR1: The user can create income entries with amount, date, and optional notes.
2. FR2: The user can create expense entries with amount, date, category/pocket, and optional notes.
3. FR3: The user can create, edit, and delete categories/pockets.
4. FR4: The user can create and update asset entries with name and value.
5. FR5: The user can edit or delete any income, expense, or asset entry.
6. FR6: The user can view a summary screen (via menu item) showing basic totals and trends.
7. FR7: The app shows a unified cash position derived from income, assets, and expenses.

### Non Functional
1. NFR1: The MVP must run on iOS and Android (mobile-only scope).
2. NFR2: Core entry flows should be optimized for quick daily logging on mobile.
3. NFR3: Summary screen should load quickly and not block core logging.
4. NFR4: The MVP does not require external integrations or bank sync.
5. NFR5: User data should be stored securely using platform-standard protections.

## User Interface Design Goals

### Overall UX Vision
A lightweight, fast-entry mobile experience focused on daily cashflow logging. Keep the main path simple and quick, with optional summaries available via a separate menu item.

### Key Interaction Paradigms
- Quick-add flow for income/expense entries
- Simple list-based views for entries and assets
- Minimal navigation (bottom tabs or simple menu)
- Low-friction category/pocket management

### Core Screens and Views
- Home / Cash Position Overview
- Add Entry (Income / Expense)
- Assets List
- Categories/Pockets Management
- Summary (menu item)
- Settings (basic app preferences)

### Accessibility: None

### Branding
Clean, minimal, utility-first design with high readability and low visual noise.

### Target Device and Platforms: Mobile Only

## Technical Assumptions

### Repository Structure: Monorepo

### Service Architecture
Monolith (single mobile app with local storage).

### Testing Requirements
Unit + Integration (core data logic and persistence).

### Additional Technical Assumptions and Requests
- Offline-first local storage is acceptable for MVP.
- No backend required for MVP (single-user, no sync).
- Simple export/backup can be considered later if needed.

## Epic List
1. **Epic 1: Foundation & Core Data Model** — Establish mobile app scaffolding, local storage, and core data structures for income, expenses, assets, and categories.
2. **Epic 2: Daily Logging Workflows** — Enable fast entry and management of income and expense records with categories/pockets.
3. **Epic 3: Asset Tracking & Cash Position** — Implement asset management and unified cash position calculations.
4. **Epic 4: Optional Summaries Screen** — Provide a separate menu screen for basic summaries and trends.

## Epic 1: Foundation & Core Data Model
Establish the mobile app foundation, navigation shell, and local data layer so the MVP can store and display finance data reliably. This epic delivers a usable app shell and persistence groundwork for all subsequent workflows.

### Story 1.1 App Shell and Navigation
As a personal finance tracker user,
I want a simple app shell with home and menu navigation,
so that I can access core workflows as they are added.

Acceptance Criteria
1. App builds and launches on iOS and Android with a home screen and menu/navigation.
2. Home screen shows empty-state placeholders for income, expenses, assets, and cash position.
3. Menu includes links for Entries, Assets, Categories/Pockets, Summary, and Settings (Summary may be stub).
4. Local storage initializes on first launch without errors.
5. Navigation between home and menu screens works without crashes.

### Story 1.2 Local Data Model and Persistence
As a user,
I want my income, expense, asset, and category data stored locally,
so that it persists between sessions.

Acceptance Criteria
1. Data models are defined for income, expense, asset, and category/pocket with required fields.
2. CRUD operations are implemented for each entity in a local storage layer.
3. Data persists after app restart.
4. Invalid records (missing required fields) are prevented from being saved.

Prerequisite: Story 1.1

## Epic 2: Daily Logging Workflows
Deliver the primary daily logging flows and category management so the user can record income and expenses efficiently.

### Story 2.1 Categories/Pockets Management
As a user,
I want to create and manage categories/pockets,
so that I can organize expenses in a way that matches my needs.

Acceptance Criteria
1. Categories/Pockets list displays existing items.
2. User can add a category/pocket with a name.
3. User can edit and delete a category/pocket.
4. Categories/pockets persist and are available to expense entry selection.

Prerequisite: Story 1.2

### Story 2.2 Expense Entry
As a user,
I want to log an expense with amount, date, category/pocket, and optional note,
so that I can track spending.

Acceptance Criteria
1. Expense entry form captures amount, date, category/pocket, and optional note.
2. Required fields are validated before saving.
3. Saved expenses appear in an expense list view.
4. Expense entries persist after app restart.

Prerequisite: Story 2.1

### Story 2.3 Income Entry
As a user,
I want to log an income entry with amount, date, and optional note,
so that I can track inflows.

Acceptance Criteria
1. Income entry form captures amount, date, and optional note.
2. Required fields are validated before saving.
3. Saved incomes appear in an income list view.
4. Income entries persist after app restart.

Prerequisite: Story 1.2

### Story 2.4 Manage Entries
As a user,
I want to view and edit or delete my income and expense entries,
so that I can correct mistakes over time.

Acceptance Criteria
1. List views show recent income and expense entries with amount and date.
2. User can edit an entry and changes persist.
3. User can delete an entry and it is removed from the list.
4. Entry updates are reflected in stored data.

Prerequisite: Stories 2.2 and 2.3

## Epic 3: Asset Tracking & Cash Position
Add asset tracking and a unified cash position to reflect the full financial picture.

### Story 3.1 Asset Management
As a user,
I want to add and manage assets with current values,
so that my cash position includes assets.

Acceptance Criteria
1. Assets list displays existing assets with name and value.
2. User can add, edit, and delete assets.
3. Asset changes persist after app restart.

Prerequisite: Story 1.2

### Story 3.2 Cash Position Calculation
As a user,
I want to see a unified cash position on the home screen,
so that I understand my overall financial state at a glance.

Acceptance Criteria
1. Home screen displays totals for income, expenses, and assets.
2. Cash position is calculated as total income minus total expenses plus total asset values.
3. Cash position updates when entries or assets change.

Prerequisite: Stories 2.2, 2.3, 3.1

## Epic 4: Optional Summaries Screen
Provide a separate, optional summary view for basic trends without interrupting daily logging.

### Story 4.1 Summary Screen
As a user,
I want a summary screen accessible from the menu,
so that I can review basic totals and trends when I choose.

Acceptance Criteria
1. Summary screen is accessible via the menu item.
2. Summary shows total income, total expenses, and net for the current month.
3. Summary includes a simple trend comparison to the previous month.
4. Summary loads quickly and does not block core logging flows.

Prerequisite: Stories 2.2 and 2.3

## Next Steps

### Architect Prompt
Review this PRD for the Mobile Expense Tracker MVP.

Key technical constraints:
- Mobile-only (iOS + Android)
- Monorepo structure
- Monolith architecture with local storage (offline-first, no backend)
- Unit + Integration testing required

Please create the technical architecture covering:
1. Mobile framework selection (React Native, Flutter, etc.)
2. Local storage solution (SQLite, Realm, etc.)
3. Data model schema for: Income, Expense, Asset, Category/Pocket
4. Project structure and folder organization
5. Core component/module breakdown aligned to the 4 epics
6. Testing strategy for local data operations

The MVP has 4 epics and 9 stories with clear prerequisites. Ensure the architecture supports incremental delivery starting with Epic 1 (Foundation & Core Data Model).
