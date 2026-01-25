# Story 1.1: App Shell and Navigation

## Epic
Epic 1: Foundation & Core Data Model

## User Story
As a personal finance tracker user,
I want a simple app shell with home and menu navigation,
so that I can access core workflows as they are added.

## Acceptance Criteria
1. App builds and launches on iOS and Android with a home screen and menu/navigation.
2. Home screen shows empty-state placeholders for income, expenses, assets, and cash position.
3. Menu includes links for Entries, Assets, Categories/Pockets, Summary, and Settings (Summary may be stub).
4. Local storage initializes on first launch without errors.
5. Navigation between home and menu screens works without crashes.

## Prerequisites
None (first story)

## Implementation Tasks

| # | Task | Files | Description | Status |
|---|------|-------|-------------|--------|
| 1.1.1 | Initialize Expo project | `package.json`, `app.json`, `tsconfig.json` | Run `npx create-expo-app`, configure TypeScript, add dependencies | [x] |
| 1.1.2 | Configure ESLint & Prettier | `.eslintrc.js`, `.prettierrc` | Set up linting with React Native rules | [x] |
| 1.1.3 | Create root layout | `app/_layout.tsx` | Set up providers, safe area, initialization logic | [x] |
| 1.1.4 | Create tab navigator | `app/(tabs)/_layout.tsx` | Configure 4 tabs: Home, Entries, Assets, Settings | [x] |
| 1.1.5 | Create Home screen stub | `app/(tabs)/index.tsx` | Empty state with placeholder for cash position | [x] |
| 1.1.6 | Create Entries screen stub | `app/(tabs)/entries.tsx` | Empty state placeholder | [x] |
| 1.1.7 | Create Assets screen stub | `app/(tabs)/assets.tsx` | Empty state placeholder | [x] |
| 1.1.8 | Create Settings screen | `app/(tabs)/settings.tsx` | Menu links to Categories, Summary | [x] |
| 1.1.9 | Create EmptyState component | `components/ui/EmptyState.tsx` | Reusable empty state with icon and message | [x] |
| 1.1.10 | Create constants | `constants/colors.ts`, `constants/layout.ts` | Color palette, spacing values | [x] |

## Dependencies to Install
```bash
npx create-expo-app budget-tracker --template expo-template-blank-typescript
cd budget-tracker
npx expo install expo-router expo-sqlite expo-status-bar react-native-safe-area-context react-native-screens
npm install zustand date-fns react-hook-form
npm install -D @types/react @typescript-eslint/eslint-plugin @typescript-eslint/parser eslint prettier
```

## Definition of Done
- [x] App launches without errors on iOS simulator
- [x] App launches without errors on Android emulator
- [x] All 4 tabs are visible and navigable
- [x] Settings screen shows menu items
- [x] Empty states display on all screens
- [x] No TypeScript errors
- [x] ESLint passes with no errors

## Dev Agent Record

### Agent Model Used
claude-sonnet-4-5

### Completion Notes
- All 10 implementation tasks completed
- TypeScript compilation passes with no errors
- ESLint passes with no errors
- Project structure set up following coding standards
- All 4 tabs (Home, Entries, Assets, Settings) created with navigation
- EmptyState component reusable across screens
- Color and layout constants defined for consistency

### File List
- `package.json` - Project dependencies and scripts
- `app.json` - Expo configuration
- `tsconfig.json` - TypeScript configuration
- `.eslintrc.js` - ESLint configuration
- `.prettierrc` - Prettier configuration
- `app/_layout.tsx` - Root layout with Stack navigator
- `app/(tabs)/_layout.tsx` - Tab navigator with 4 tabs
- `app/(tabs)/index.tsx` - Home screen with cash position placeholder
- `app/(tabs)/entries.tsx` - Entries screen with empty state
- `app/(tabs)/assets.tsx` - Assets screen with empty state
- `app/(tabs)/settings.tsx` - Settings screen with menu links
- `components/ui/EmptyState.tsx` - Reusable empty state component
- `constants/colors.ts` - Color palette constants
- `constants/layout.ts` - Layout spacing and sizing constants
- `constants/index.ts` - Constants barrel export

### Status
Ready for Review
