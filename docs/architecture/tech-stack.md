# Tech Stack

This is the **definitive technology selection** for the project. All development must use these exact technologies and versions.

| Category | Technology | Version | Purpose | Rationale |
|----------|------------|---------|---------|-----------|
| Language | TypeScript | 5.3+ | Primary language | Type safety, better DX, catch errors at compile time |
| Framework | React Native | 0.74+ | Cross-platform mobile UI | Single codebase for iOS/Android |
| Platform | Expo | SDK 51+ | Managed RN workflow | Simplified builds, OTA updates, rich ecosystem |
| Navigation | Expo Router | 3.x | File-based routing | Intuitive structure, deep linking support |
| State Management | Zustand | 4.x | Global state | Minimal boilerplate, TypeScript-first, performant |
| Local Database | expo-sqlite | 14.x | Persistent storage | Relational queries, good performance, Expo-native |
| UI Components | React Native core | - | Base components | No external UI library needed for MVP simplicity |
| Styling | StyleSheet | - | Component styles | Native performance, no runtime overhead |
| Date Handling | date-fns | 3.x | Date formatting/manipulation | Lightweight, tree-shakeable, immutable |
| Forms | React Hook Form | 7.x | Form state & validation | Performant, minimal re-renders |
| Testing | Jest | 29.x | Unit testing | Standard for RN, good TypeScript support |
| Testing | React Native Testing Library | 12.x | Component testing | Testing best practices, user-centric queries |
| Linting | ESLint | 8.x | Code quality | Catch errors, enforce conventions |
| Formatting | Prettier | 3.x | Code formatting | Consistent code style |
| Build | EAS Build | - | Native builds | Cloud builds for iOS/Android without local setup |

## Not Included (MVP Scope)

| Category | Reason for Exclusion |
|----------|---------------------|
| Backend/API | No server needed — local storage only |
| Authentication | Single-user app — no login required |
| Analytics | Deferred to post-MVP |
| Crash Reporting | Deferred to post-MVP |
| E2E Testing | Unit + Integration sufficient for MVP |
| CI/CD Pipeline | Manual EAS builds sufficient for MVP |
