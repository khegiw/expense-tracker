# Epic 1: Foundation & Core Data Model
Establish the mobile app foundation, navigation shell, and local data layer so the MVP can store and display finance data reliably. This epic delivers a usable app shell and persistence groundwork for all subsequent workflows.

## Story 1.1 App Shell and Navigation
As a personal finance tracker user,
I want a simple app shell with home and menu navigation,
so that I can access core workflows as they are added.

Acceptance Criteria
1. App builds and launches on iOS and Android with a home screen and menu/navigation.
2. Home screen shows empty-state placeholders for income, expenses, assets, and cash position.
3. Menu includes links for Entries, Assets, Categories/Pockets, Summary, and Settings (Summary may be stub).
4. Local storage initializes on first launch without errors.
5. Navigation between home and menu screens works without crashes.

## Story 1.2 Local Data Model and Persistence
As a user,
I want my income, expense, asset, and category data stored locally,
so that it persists between sessions.

Acceptance Criteria
1. Data models are defined for income, expense, asset, and category/pocket with required fields.
2. CRUD operations are implemented for each entity in a local storage layer.
3. Data persists after app restart.
4. Invalid records (missing required fields) are prevented from being saved.

Prerequisite: Story 1.1
