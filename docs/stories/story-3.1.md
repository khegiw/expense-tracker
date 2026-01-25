# Story 3.1: Asset Management

## Epic
Epic 3: Asset Tracking & Cash Position

## User Story
As a user,
I want to add and manage assets with current values,
so that my cash position includes assets.

## Acceptance Criteria
1. Assets list displays existing assets with name and value.
2. User can add, edit, and delete assets.
3. Asset changes persist after app restart.

## Prerequisites
Story 1.2 (Local Data Model and Persistence)

## Implementation Tasks

| # | Task | Files | Description | Status |
|---|------|-------|-------------|--------|
| 3.1.1 | Create AssetItem component | `components/lists/AssetItem.tsx` | Name and value display | [x] |
| 3.1.2 | Create AssetList component | `components/lists/AssetList.tsx` | FlatList of assets | [x] |
| 3.1.3 | Create AssetForm component | `components/forms/AssetForm.tsx` | Name and value inputs | [x] |
| 3.1.4 | Update Assets screen | `app/(tabs)/assets.tsx` | List with add button | [x] |
| 3.1.5 | Create Add asset screen | `app/add/asset.tsx` | Form to add new asset | [x] |
| 3.1.6 | Create Edit asset screen | `app/edit/asset/[id].tsx` | Edit/delete asset | [x] |

## Form Fields
| Field | Type | Required | Validation |
|-------|------|----------|------------|
| Name | text | Yes | Non-empty, max 100 chars |
| Value | number | Yes | >= 0 |

## Asset Examples
- Savings Account: $5,000
- Car: $15,000
- Investment Portfolio: $10,000
- Cash on Hand: $500

## Definition of Done
- [x] Assets tab shows list of all assets
- [x] Each asset shows name and formatted value
- [x] Can add new asset with name and value
- [x] Can edit existing asset
- [x] Can delete asset with confirmation
- [x] Empty state shows when no assets exist
- [x] Assets persist after app restart
- [x] Total assets value displayed at top of list

## Dev Agent Record

### Agent Model Used
claude-sonnet-4-5

### Completion Notes
- All 6 implementation tasks completed
- TypeScript compilation passes
- ESLint passes with no errors
- Full CRUD UI for assets implemented
- Total assets summary displayed at top
- Form validation for name and value
- Edit screens pre-populate with existing data
- Delete confirmation dialogs
- Reused form components from previous stories

### File List
- `components/lists/AssetItem.tsx` - Asset row component
- `components/lists/AssetList.tsx` - Asset list with total summary
- `components/forms/AssetForm.tsx` - Asset form with validation
- `app/(tabs)/assets.tsx` - Assets screen with add button
- `app/add/asset.tsx` - Add asset screen
- `app/edit/asset/[id].tsx` - Edit asset screen

### Status
Ready for Review
