# High Level Architecture

## Technical Summary

The Mobile Expense Tracker is a cross-platform mobile application built with **React Native via Expo**, targeting iOS and Android from a single TypeScript codebase. The app follows a **local-first architecture** with all data persisted in an embedded **SQLite database** using expo-sqlite. State management is handled by **Zustand** for its simplicity and minimal boilerplate. Navigation uses **Expo Router** for file-based routing. This architecture prioritizes fast entry workflows (under 20 seconds) and instant app launch (under 2 seconds) as specified in the PRD success metrics.

## Platform and Infrastructure

**Platform:** Mobile (iOS + Android via Expo)
**Runtime:** React Native with Expo managed workflow
**Storage:** Local SQLite database (no cloud services)
**Distribution:** App Store (iOS) and Google Play (Android)

No cloud infrastructure, backend servers, or external services are required for MVP. The app is entirely self-contained.

## Repository Structure

**Structure:** Monorepo (single package)
**Rationale:** With no backend and a single mobile app, a simple single-package structure is sufficient. No need for Turborepo/Nx complexity.

```
budget-tracker/
├── app/                    # Expo Router screens
├── components/             # Reusable UI components
├── hooks/                  # Custom React hooks
├── stores/                 # Zustand state stores
├── services/               # Data access layer (SQLite)
├── types/                  # TypeScript interfaces
├── constants/              # App constants
├── utils/                  # Utility functions
├── assets/                 # Images, fonts
└── docs/                   # Documentation
```

## High Level Architecture Diagram

```mermaid
graph TB
    subgraph Mobile App
        UI[React Native UI]
        NAV[Expo Router]
        STATE[Zustand Stores]
        SVC[Data Services]
        DB[(SQLite Database)]
    end

    UI --> NAV
    UI --> STATE
    STATE --> SVC
    SVC --> DB

    subgraph Screens
        HOME[Home/Cash Position]
        ENTRY[Add Entry]
        ASSETS[Assets List]
        CAT[Categories]
        SUM[Summary]
    end

    NAV --> Screens
```

## Architectural Patterns

- **Local-First Architecture:** All data stored locally, no network dependency — _Rationale:_ Enables offline usage, instant responsiveness, and simplifies MVP scope
- **Component-Based UI:** Reusable React Native components with TypeScript — _Rationale:_ Maintainability and consistency across screens
- **Repository Pattern:** Data access abstracted through service layer — _Rationale:_ Isolates SQLite logic, enables future migration to different storage
- **Unidirectional Data Flow:** Zustand stores as single source of truth — _Rationale:_ Predictable state management, easy debugging
