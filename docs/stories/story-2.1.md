# Story 2.1: Categories/Pockets Management

## Epic
Epic 2: Daily Logging Workflows

## User Story
As a user,
I want to create and manage categories/pockets,
so that I can organize expenses in a way that matches my needs.

## Acceptance Criteria
1. Categories/Pockets list displays existing items.
2. User can add a category/pocket with a name.
3. User can edit and delete a category/pocket.
4. Categories/pockets persist and are available to expense entry selection.

## Prerequisites
Story 1.2 (Local Data Model and Persistence)

## Implementation Tasks

| # | Task | Files | Description | Status |
|---|------|-------|-------------|--------|
| 2.1.1 | Create CategoryItem component | `components/lists/CategoryItem.tsx` | Single category row with edit/delete | [x] |
| 2.1.2 | Create CategoryList component | `components/lists/CategoryList.tsx` | FlatList of categories | [x] |
| 2.1.3 | Create CategoryForm component | `components/forms/CategoryForm.tsx` | Name input with validation | [x] |
| 2.1.4 | Create Categories list screen | `app/categories/index.tsx` | List with add button | [x] |
| 2.1.5 | Create Edit category screen | `app/categories/[id].tsx` | Edit/delete existing category | [x] |
| 2.1.6 | Link from Settings | Update `app/(tabs)/settings.tsx` | Add navigation to categories | [x] |

## UI Components Needed
- CategoryItem: Pressable row with category name, edit icon, delete icon
- CategoryList: FlatList wrapper with empty state
- CategoryForm: TextInput for name with Save button

## Definition of Done
- [x] Categories list screen accessible from Settings
- [x] Can add a new category with name
- [x] Can edit existing category name
- [x] Can delete a category (with confirmation)
- [x] Empty state shows when no categories exist
- [x] Categories persist after app restart
- [x] Form validates name is not empty

## Dev Agent Record

### Agent Model Used
claude-sonnet-4-5

### Completion Notes
- All 6 implementation tasks completed
- TypeScript compilation passes with no errors
- ESLint passes with no errors
- Full CRUD UI for categories implemented
- Modal-based add category flow
- Dynamic route for edit category
- Confirmation dialog for delete
- Form validation for empty names
- Empty state handling
- Navigation from Settings screen

### File List
- `components/lists/CategoryItem.tsx` - Category row component
- `components/lists/CategoryList.tsx` - Category list with empty state
- `components/forms/CategoryForm.tsx` - Category form with validation
- `app/categories/index.tsx` - Categories list screen with add modal
- `app/categories/[id].tsx` - Edit category screen
- `app/(tabs)/settings.tsx` - Updated with navigation link

### Status
Ready for Review
