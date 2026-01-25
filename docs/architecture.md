# Mobile Expense Tracker Architecture Document

## Introduction

This document outlines the mobile architecture for the Mobile Expense Tracker MVP, a cross-platform iOS/Android application for personal cashflow tracking. It serves as the single source of truth for AI-driven development.

Unlike traditional fullstack applications, this is a **self-contained mobile app** with embedded local storage — no backend servers, APIs, or cloud infrastructure required for MVP. This architectural simplicity enables rapid development while meeting all functional requirements.

### Starter Template or Existing Project

**N/A - Greenfield project**

This is a new mobile application built from scratch using Expo (React Native). No existing codebase or starter template constraints apply.

### Change Log

| Date | Version | Description | Author |
|------|---------|-------------|--------|
| 2026-01-24 | v1.0 | Complete mobile architecture document | Winston |

## High Level Architecture

### Technical Summary

The Mobile Expense Tracker is a cross-platform mobile application built with **React Native via Expo**, targeting iOS and Android from a single TypeScript codebase. The app follows a **local-first architecture** with all data persisted in an embedded **SQLite database** using expo-sqlite. State management is handled by **Zustand** for its simplicity and minimal boilerplate. Navigation uses **Expo Router** for file-based routing. This architecture prioritizes fast entry workflows (under 20 seconds) and instant app launch (under 2 seconds) as specified in the PRD success metrics.

### Platform and Infrastructure

**Platform:** Mobile (iOS + Android via Expo)
**Runtime:** React Native with Expo managed workflow
**Storage:** Local SQLite database (no cloud services)
**Distribution:** App Store (iOS) and Google Play (Android)

No cloud infrastructure, backend servers, or external services are required for MVP. The app is entirely self-contained.

### Repository Structure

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

### High Level Architecture Diagram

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

### Architectural Patterns

- **Local-First Architecture:** All data stored locally, no network dependency — _Rationale:_ Enables offline usage, instant responsiveness, and simplifies MVP scope
- **Component-Based UI:** Reusable React Native components with TypeScript — _Rationale:_ Maintainability and consistency across screens
- **Repository Pattern:** Data access abstracted through service layer — _Rationale:_ Isolates SQLite logic, enables future migration to different storage
- **Unidirectional Data Flow:** Zustand stores as single source of truth — _Rationale:_ Predictable state management, easy debugging

## Tech Stack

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

### Not Included (MVP Scope)

| Category | Reason for Exclusion |
|----------|---------------------|
| Backend/API | No server needed — local storage only |
| Authentication | Single-user app — no login required |
| Analytics | Deferred to post-MVP |
| Crash Reporting | Deferred to post-MVP |
| E2E Testing | Unit + Integration sufficient for MVP |
| CI/CD Pipeline | Manual EAS builds sufficient for MVP |

## Data Models

Core data entities derived from PRD functional requirements (FR1-FR7).

### Category

**Purpose:** Organize expenses into user-defined groups (called "pockets" in PRD)

**Key Attributes:**
- `id`: string (UUID) — Unique identifier
- `name`: string — Category display name
- `createdAt`: number — Unix timestamp

```typescript
interface Category {
  id: string;
  name: string;
  createdAt: number;
}
```

**Relationships:**
- One-to-many with Expense (a category has many expenses)

---

### Income

**Purpose:** Track money inflows (salary, freelance, gifts, etc.)

**Key Attributes:**
- `id`: string (UUID) — Unique identifier
- `amount`: number — Positive decimal value
- `date`: number — Unix timestamp of income date
- `notes`: string | null — Optional description
- `createdAt`: number — Record creation timestamp

```typescript
interface Income {
  id: string;
  amount: number;
  date: number;
  notes: string | null;
  createdAt: number;
}
```

**Relationships:**
- None (standalone entity)

---

### Expense

**Purpose:** Track money outflows with category assignment

**Key Attributes:**
- `id`: string (UUID) — Unique identifier
- `amount`: number — Positive decimal value
- `date`: number — Unix timestamp of expense date
- `categoryId`: string — Foreign key to Category
- `notes`: string | null — Optional description
- `createdAt`: number — Record creation timestamp

```typescript
interface Expense {
  id: string;
  amount: number;
  date: number;
  categoryId: string;
  notes: string | null;
  createdAt: number;
}
```

**Relationships:**
- Many-to-one with Category (each expense belongs to one category)

---

### Asset

**Purpose:** Track valuable possessions that contribute to net worth

**Key Attributes:**
- `id`: string (UUID) — Unique identifier
- `name`: string — Asset description (e.g., "Savings Account", "Car")
- `value`: number — Current monetary value
- `updatedAt`: number — Last value update timestamp
- `createdAt`: number — Record creation timestamp

```typescript
interface Asset {
  id: string;
  name: string;
  value: number;
  updatedAt: number;
  createdAt: number;
}
```

**Relationships:**
- None (standalone entity)

---

### Entity Relationship Diagram

```mermaid
erDiagram
    CATEGORY ||--o{ EXPENSE : "has many"
    CATEGORY {
        string id PK
        string name
        number createdAt
    }
    INCOME {
        string id PK
        number amount
        number date
        string notes
        number createdAt
    }
    EXPENSE {
        string id PK
        number amount
        number date
        string categoryId FK
        string notes
        number createdAt
    }
    ASSET {
        string id PK
        string name
        number value
        number updatedAt
        number createdAt
    }
```

### Computed Values (Not Stored)

These are calculated at runtime, not persisted:

| Value | Formula |
|-------|---------|
| Total Income | `SUM(income.amount)` |
| Total Expenses | `SUM(expense.amount)` |
| Total Assets | `SUM(asset.value)` |
| Cash Position | `Total Income - Total Expenses + Total Assets` |
| Monthly Net | `Monthly Income - Monthly Expenses` |

## Database Schema

SQLite schema implementation for expo-sqlite.

### Schema Definition

```sql
-- Categories table
CREATE TABLE IF NOT EXISTS categories (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    created_at INTEGER NOT NULL
);

-- Income table
CREATE TABLE IF NOT EXISTS income (
    id TEXT PRIMARY KEY,
    amount REAL NOT NULL CHECK (amount > 0),
    date INTEGER NOT NULL,
    notes TEXT,
    created_at INTEGER NOT NULL
);

-- Expenses table
CREATE TABLE IF NOT EXISTS expenses (
    id TEXT PRIMARY KEY,
    amount REAL NOT NULL CHECK (amount > 0),
    date INTEGER NOT NULL,
    category_id TEXT NOT NULL,
    notes TEXT,
    created_at INTEGER NOT NULL,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT
);

-- Assets table
CREATE TABLE IF NOT EXISTS assets (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    value REAL NOT NULL CHECK (value >= 0),
    updated_at INTEGER NOT NULL,
    created_at INTEGER NOT NULL
);

-- Indexes for common queries
CREATE INDEX IF NOT EXISTS idx_income_date ON income(date);
CREATE INDEX IF NOT EXISTS idx_expenses_date ON expenses(date);
CREATE INDEX IF NOT EXISTS idx_expenses_category ON expenses(category_id);
```

### Database Initialization

```typescript
import * as SQLite from 'expo-sqlite';

const DATABASE_NAME = 'budget_tracker.db';

export async function initDatabase(): Promise<SQLite.SQLiteDatabase> {
  const db = await SQLite.openDatabaseAsync(DATABASE_NAME);

  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS income (
      id TEXT PRIMARY KEY,
      amount REAL NOT NULL CHECK (amount > 0),
      date INTEGER NOT NULL,
      notes TEXT,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS expenses (
      id TEXT PRIMARY KEY,
      amount REAL NOT NULL CHECK (amount > 0),
      date INTEGER NOT NULL,
      category_id TEXT NOT NULL,
      notes TEXT,
      created_at INTEGER NOT NULL,
      FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT
    );

    CREATE TABLE IF NOT EXISTS assets (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      value REAL NOT NULL CHECK (value >= 0),
      updated_at INTEGER NOT NULL,
      created_at INTEGER NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_income_date ON income(date);
    CREATE INDEX IF NOT EXISTS idx_expenses_date ON expenses(date);
    CREATE INDEX IF NOT EXISTS idx_expenses_category ON expenses(category_id);
  `);

  return db;
}
```

### Common Queries

```sql
-- Get cash position
SELECT
  (SELECT COALESCE(SUM(amount), 0) FROM income) -
  (SELECT COALESCE(SUM(amount), 0) FROM expenses) +
  (SELECT COALESCE(SUM(value), 0) FROM assets) AS cash_position;

-- Get monthly totals for current month
SELECT
  (SELECT COALESCE(SUM(amount), 0) FROM income
   WHERE date >= ? AND date < ?) AS monthly_income,
  (SELECT COALESCE(SUM(amount), 0) FROM expenses
   WHERE date >= ? AND date < ?) AS monthly_expenses;

-- Get expenses by category
SELECT c.name, SUM(e.amount) as total
FROM expenses e
JOIN categories c ON e.category_id = c.id
WHERE e.date >= ? AND e.date < ?
GROUP BY c.id
ORDER BY total DESC;

-- Get recent entries (for list views)
SELECT * FROM expenses ORDER BY date DESC LIMIT 50;
SELECT * FROM income ORDER BY date DESC LIMIT 50;
```

## Component Architecture

### Screen Organization (Expo Router)

```
app/
├── _layout.tsx              # Root layout with providers
├── (tabs)/                  # Tab navigator group
│   ├── _layout.tsx          # Tab bar configuration
│   ├── index.tsx            # Home / Cash Position
│   ├── entries.tsx          # Income & Expense list
│   ├── assets.tsx           # Assets list
│   └── settings.tsx         # Settings screen
├── add/
│   ├── expense.tsx          # Add expense form
│   └── income.tsx           # Add income form
├── edit/
│   ├── expense/[id].tsx     # Edit expense
│   ├── income/[id].tsx      # Edit income
│   └── asset/[id].tsx       # Edit asset
├── categories/
│   ├── index.tsx            # Categories list
│   └── [id].tsx             # Edit category
├── summary.tsx              # Summary/trends screen
└── add-asset.tsx            # Add asset form
```

### Component Hierarchy

```
components/
├── ui/                      # Generic UI primitives
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Input.tsx
│   ├── AmountInput.tsx      # Numeric input with formatting
│   ├── DatePicker.tsx       # Date selection wrapper
│   ├── EmptyState.tsx
│   └── LoadingSpinner.tsx
├── forms/                   # Form components
│   ├── ExpenseForm.tsx
│   ├── IncomeForm.tsx
│   ├── AssetForm.tsx
│   └── CategoryForm.tsx
├── lists/                   # List components
│   ├── EntryList.tsx        # Generic entry list
│   ├── EntryItem.tsx        # Single entry row
│   ├── AssetList.tsx
│   ├── AssetItem.tsx
│   ├── CategoryList.tsx
│   └── CategoryItem.tsx
├── home/                    # Home screen components
│   ├── CashPositionCard.tsx
│   ├── QuickActions.tsx
│   └── RecentEntries.tsx
└── summary/                 # Summary screen components
    ├── MonthlyTotals.tsx
    ├── TrendComparison.tsx
    └── CategoryBreakdown.tsx
```

### Component Template

```typescript
import { View, Text, StyleSheet } from 'react-native';

interface Props {
  title: string;
  amount: number;
}

export function CashPositionCard({ title, amount }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.amount}>${amount.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
  },
  title: {
    fontSize: 14,
    color: '#666',
  },
  amount: {
    fontSize: 32,
    fontWeight: 'bold',
  },
});
```

### Navigation Flow

```mermaid
graph TD
    TABS[Tab Navigator]

    TABS --> HOME[Home]
    TABS --> ENTRIES[Entries]
    TABS --> ASSETS[Assets]
    TABS --> SETTINGS[Settings]

    HOME --> ADD_EXP[Add Expense]
    HOME --> ADD_INC[Add Income]

    ENTRIES --> EDIT_EXP[Edit Expense]
    ENTRIES --> EDIT_INC[Edit Income]

    ASSETS --> ADD_ASSET[Add Asset]
    ASSETS --> EDIT_ASSET[Edit Asset]

    SETTINGS --> CATEGORIES[Categories]
    SETTINGS --> SUMMARY[Summary]

    CATEGORIES --> EDIT_CAT[Edit Category]
```

## State Management

Zustand stores for global application state.

### Store Organization

```
stores/
├── useAppStore.ts           # Combined app store (single store pattern)
├── selectors.ts             # Derived state selectors
└── types.ts                 # Store type definitions
```

### Store Structure

```typescript
import { create } from 'zustand';
import { Category, Income, Expense, Asset } from '../types';

interface AppState {
  categories: Category[];
  income: Income[];
  expenses: Expense[];
  assets: Asset[];

  isLoading: boolean;
  isInitialized: boolean;

  loadCategories: () => Promise<void>;
  addCategory: (name: string) => Promise<Category>;
  updateCategory: (id: string, name: string) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;

  loadIncome: () => Promise<void>;
  addIncome: (data: Omit<Income, 'id' | 'createdAt'>) => Promise<Income>;
  updateIncome: (id: string, data: Partial<Income>) => Promise<void>;
  deleteIncome: (id: string) => Promise<void>;

  loadExpenses: () => Promise<void>;
  addExpense: (data: Omit<Expense, 'id' | 'createdAt'>) => Promise<Expense>;
  updateExpense: (id: string, data: Partial<Expense>) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;

  loadAssets: () => Promise<void>;
  addAsset: (data: Omit<Asset, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Asset>;
  updateAsset: (id: string, data: Partial<Asset>) => Promise<void>;
  deleteAsset: (id: string) => Promise<void>;

  initialize: () => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  categories: [],
  income: [],
  expenses: [],
  assets: [],
  isLoading: false,
  isInitialized: false,

  initialize: async () => {
    set({ isLoading: true });
    await Promise.all([
      get().loadCategories(),
      get().loadIncome(),
      get().loadExpenses(),
      get().loadAssets(),
    ]);
    set({ isLoading: false, isInitialized: true });
  },
}));
```

### Selectors (Computed Values)

```typescript
import { useAppStore } from './useAppStore';

export const useTotalIncome = () =>
  useAppStore((state) =>
    state.income.reduce((sum, i) => sum + i.amount, 0)
  );

export const useTotalExpenses = () =>
  useAppStore((state) =>
    state.expenses.reduce((sum, e) => sum + e.amount, 0)
  );

export const useTotalAssets = () =>
  useAppStore((state) =>
    state.assets.reduce((sum, a) => sum + a.value, 0)
  );

export const useCashPosition = () => {
  const totalIncome = useTotalIncome();
  const totalExpenses = useTotalExpenses();
  const totalAssets = useTotalAssets();
  return totalIncome - totalExpenses + totalAssets;
};

export const useMonthlyTotals = (year: number, month: number) => {
  const startOfMonth = new Date(year, month, 1).getTime();
  const endOfMonth = new Date(year, month + 1, 1).getTime();

  return useAppStore((state) => {
    const monthlyIncome = state.income
      .filter((i) => i.date >= startOfMonth && i.date < endOfMonth)
      .reduce((sum, i) => sum + i.amount, 0);

    const monthlyExpenses = state.expenses
      .filter((e) => e.date >= startOfMonth && e.date < endOfMonth)
      .reduce((sum, e) => sum + e.amount, 0);

    return { monthlyIncome, monthlyExpenses, net: monthlyIncome - monthlyExpenses };
  });
};

export const useCategoryById = (id: string) =>
  useAppStore((state) => state.categories.find((c) => c.id === id));
```

### State Management Patterns

- **Single store:** All app state in one store for simplicity
- **Actions in store:** CRUD operations defined as store methods
- **Services separation:** Actions call service layer for DB operations
- **Optimistic updates:** Update UI immediately, rollback on error
- **Selector hooks:** Derived state computed via selectors for performance

## Services Layer

Data access layer abstracting SQLite operations.

### Service Organization

```
services/
├── database.ts              # Database initialization & connection
├── categoryService.ts       # Category CRUD operations
├── incomeService.ts         # Income CRUD operations
├── expenseService.ts        # Expense CRUD operations
├── assetService.ts          # Asset CRUD operations
└── summaryService.ts        # Aggregation queries
```

### Database Service

```typescript
import * as SQLite from 'expo-sqlite';

let db: SQLite.SQLiteDatabase | null = null;

export async function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (db) return db;

  db = await SQLite.openDatabaseAsync('budget_tracker.db');
  await initializeSchema(db);
  return db;
}

async function initializeSchema(database: SQLite.SQLiteDatabase): Promise<void> {
  await database.execAsync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS income (
      id TEXT PRIMARY KEY,
      amount REAL NOT NULL CHECK (amount > 0),
      date INTEGER NOT NULL,
      notes TEXT,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS expenses (
      id TEXT PRIMARY KEY,
      amount REAL NOT NULL CHECK (amount > 0),
      date INTEGER NOT NULL,
      category_id TEXT NOT NULL,
      notes TEXT,
      created_at INTEGER NOT NULL,
      FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT
    );

    CREATE TABLE IF NOT EXISTS assets (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      value REAL NOT NULL CHECK (value >= 0),
      updated_at INTEGER NOT NULL,
      created_at INTEGER NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_income_date ON income(date);
    CREATE INDEX IF NOT EXISTS idx_expenses_date ON expenses(date);
    CREATE INDEX IF NOT EXISTS idx_expenses_category ON expenses(category_id);
  `);
}
```

### Example Service (Expense)

```typescript
import { getDatabase } from './database';
import { Expense } from '../types';
import { generateUUID } from '../utils/uuid';

export async function getAllExpenses(): Promise<Expense[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<{
    id: string;
    amount: number;
    date: number;
    category_id: string;
    notes: string | null;
    created_at: number;
  }>('SELECT * FROM expenses ORDER BY date DESC');

  return rows.map((row) => ({
    id: row.id,
    amount: row.amount,
    date: row.date,
    categoryId: row.category_id,
    notes: row.notes,
    createdAt: row.created_at,
  }));
}

export async function createExpense(data: {
  amount: number;
  date: number;
  categoryId: string;
  notes: string | null;
}): Promise<Expense> {
  const db = await getDatabase();
  const id = generateUUID();
  const createdAt = Date.now();

  await db.runAsync(
    'INSERT INTO expenses (id, amount, date, category_id, notes, created_at) VALUES (?, ?, ?, ?, ?, ?)',
    [id, data.amount, data.date, data.categoryId, data.notes, createdAt]
  );

  return {
    id,
    amount: data.amount,
    date: data.date,
    categoryId: data.categoryId,
    notes: data.notes,
    createdAt,
  };
}

export async function updateExpense(
  id: string,
  data: Partial<Omit<Expense, 'id' | 'createdAt'>>
): Promise<void> {
  const db = await getDatabase();
  const fields: string[] = [];
  const values: (string | number | null)[] = [];

  if (data.amount !== undefined) {
    fields.push('amount = ?');
    values.push(data.amount);
  }
  if (data.date !== undefined) {
    fields.push('date = ?');
    values.push(data.date);
  }
  if (data.categoryId !== undefined) {
    fields.push('category_id = ?');
    values.push(data.categoryId);
  }
  if (data.notes !== undefined) {
    fields.push('notes = ?');
    values.push(data.notes);
  }

  if (fields.length === 0) return;

  values.push(id);
  await db.runAsync(
    `UPDATE expenses SET ${fields.join(', ')} WHERE id = ?`,
    values
  );
}

export async function deleteExpense(id: string): Promise<void> {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM expenses WHERE id = ?', [id]);
}
```

### Service Pattern Summary

| Pattern | Implementation |
|---------|----------------|
| **Singleton DB** | Single database connection cached in module |
| **Async/await** | All operations return Promises |
| **Type mapping** | Convert snake_case DB columns to camelCase TS |
| **UUID generation** | Client-side ID generation before insert |
| **Parameterized queries** | Prevent SQL injection |

## Project Structure

Complete folder organization for the Expo project.

```
budget-tracker/
├── app/                          # Expo Router screens
│   ├── _layout.tsx               # Root layout (providers, initialization)
│   ├── (tabs)/                   # Tab navigator group
│   │   ├── _layout.tsx           # Tab bar configuration
│   │   ├── index.tsx             # Home screen (cash position)
│   │   ├── entries.tsx           # Entries list (income + expenses)
│   │   ├── assets.tsx            # Assets list
│   │   └── settings.tsx          # Settings menu
│   ├── add/
│   │   ├── expense.tsx           # Add expense form
│   │   └── income.tsx            # Add income form
│   ├── edit/
│   │   ├── expense/[id].tsx      # Edit expense
│   │   ├── income/[id].tsx       # Edit income
│   │   └── asset/[id].tsx        # Edit asset
│   ├── categories/
│   │   ├── index.tsx             # Categories list
│   │   └── [id].tsx              # Edit category
│   ├── summary.tsx               # Summary/trends screen
│   └── add-asset.tsx             # Add asset form
│
├── components/                   # Reusable components
│   ├── ui/                       # Generic UI primitives
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── AmountInput.tsx
│   │   ├── DatePicker.tsx
│   │   ├── EmptyState.tsx
│   │   └── LoadingSpinner.tsx
│   ├── forms/                    # Form components
│   │   ├── ExpenseForm.tsx
│   │   ├── IncomeForm.tsx
│   │   ├── AssetForm.tsx
│   │   └── CategoryForm.tsx
│   ├── lists/                    # List components
│   │   ├── EntryList.tsx
│   │   ├── EntryItem.tsx
│   │   ├── AssetList.tsx
│   │   ├── AssetItem.tsx
│   │   ├── CategoryList.tsx
│   │   └── CategoryItem.tsx
│   ├── home/                     # Home screen components
│   │   ├── CashPositionCard.tsx
│   │   ├── QuickActions.tsx
│   │   └── RecentEntries.tsx
│   └── summary/                  # Summary screen components
│       ├── MonthlyTotals.tsx
│       ├── TrendComparison.tsx
│       └── CategoryBreakdown.tsx
│
├── stores/                       # Zustand state management
│   ├── useAppStore.ts            # Main app store
│   └── selectors.ts              # Derived state selectors
│
├── services/                     # Data access layer
│   ├── database.ts               # SQLite initialization
│   ├── categoryService.ts
│   ├── incomeService.ts
│   ├── expenseService.ts
│   ├── assetService.ts
│   └── summaryService.ts
│
├── types/                        # TypeScript definitions
│   └── index.ts                  # All entity interfaces
│
├── utils/                        # Utility functions
│   ├── uuid.ts                   # UUID generation
│   ├── formatters.ts             # Currency/date formatting
│   └── dateUtils.ts              # Date manipulation helpers
│
├── constants/                    # App constants
│   ├── colors.ts                 # Color palette
│   └── layout.ts                 # Spacing, sizing constants
│
├── hooks/                        # Custom React hooks
│   ├── useInitialize.ts          # App initialization hook
│   └── useDebounce.ts            # Input debouncing
│
├── assets/                       # Static assets
│   ├── fonts/                    # Custom fonts (if any)
│   └── images/                   # Icons, images
│
├── docs/                         # Documentation
│   ├── prd.md                    # Product requirements
│   ├── architecture.md           # This document
│   └── brief.md                  # Project brief
│
├── __tests__/                    # Test files
│   ├── services/                 # Service tests
│   ├── stores/                   # Store tests
│   └── components/               # Component tests
│
├── app.json                      # Expo configuration
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
├── babel.config.js               # Babel config
├── .eslintrc.js                  # ESLint config
├── .prettierrc                   # Prettier config
└── README.md                     # Project readme
```

### Key Files

| File | Purpose |
|------|---------|
| `app/_layout.tsx` | Root layout with DatabaseProvider, store initialization |
| `stores/useAppStore.ts` | Single Zustand store for all app state |
| `services/database.ts` | SQLite connection and schema initialization |
| `types/index.ts` | All TypeScript interfaces exported from one place |

## Testing Strategy

Unit and integration testing approach for MVP.

### Testing Pyramid

```
        ┌─────────────┐
        │   Manual    │  ← Dogfooding validation
        ├─────────────┤
        │ Integration │  ← Service + Store tests
        ├─────────────┤
        │    Unit     │  ← Utils, formatters, selectors
        └─────────────┘
```

### Test Organization

```
__tests__/
├── services/                    # Service layer tests
│   ├── categoryService.test.ts
│   ├── incomeService.test.ts
│   ├── expenseService.test.ts
│   └── assetService.test.ts
├── stores/                      # Store tests
│   ├── useAppStore.test.ts
│   └── selectors.test.ts
├── utils/                       # Utility tests
│   ├── formatters.test.ts
│   └── dateUtils.test.ts
└── components/                  # Component tests
    ├── ui/
    │   └── AmountInput.test.tsx
    └── forms/
        └── ExpenseForm.test.tsx
```

### Test Examples

**Service Test (Integration)**

```typescript
import { createExpense, getAllExpenses, deleteExpense } from '../../services/expenseService';
import { createCategory } from '../../services/categoryService';
import { getDatabase } from '../../services/database';

describe('expenseService', () => {
  beforeEach(async () => {
    const db = await getDatabase();
    await db.execAsync('DELETE FROM expenses');
    await db.execAsync('DELETE FROM categories');
  });

  it('creates and retrieves an expense', async () => {
    const category = await createCategory('Food');

    const expense = await createExpense({
      amount: 25.50,
      date: Date.now(),
      categoryId: category.id,
      notes: 'Lunch',
    });

    expect(expense.id).toBeDefined();
    expect(expense.amount).toBe(25.50);

    const allExpenses = await getAllExpenses();
    expect(allExpenses).toHaveLength(1);
    expect(allExpenses[0].id).toBe(expense.id);
  });

  it('deletes an expense', async () => {
    const category = await createCategory('Food');
    const expense = await createExpense({
      amount: 10,
      date: Date.now(),
      categoryId: category.id,
      notes: null,
    });

    await deleteExpense(expense.id);

    const allExpenses = await getAllExpenses();
    expect(allExpenses).toHaveLength(0);
  });
});
```

**Selector Test (Unit)**

```typescript
import { useAppStore } from '../../stores/useAppStore';

describe('selectors', () => {
  beforeEach(() => {
    useAppStore.setState({
      income: [
        { id: '1', amount: 1000, date: Date.now(), notes: null, createdAt: Date.now() },
        { id: '2', amount: 500, date: Date.now(), notes: null, createdAt: Date.now() },
      ],
      expenses: [
        { id: '1', amount: 200, date: Date.now(), categoryId: 'cat1', notes: null, createdAt: Date.now() },
      ],
      assets: [
        { id: '1', name: 'Savings', value: 5000, updatedAt: Date.now(), createdAt: Date.now() },
      ],
    });
  });

  it('calculates total income', () => {
    const state = useAppStore.getState();
    const total = state.income.reduce((sum, i) => sum + i.amount, 0);
    expect(total).toBe(1500);
  });

  it('calculates cash position', () => {
    const state = useAppStore.getState();
    const income = state.income.reduce((sum, i) => sum + i.amount, 0);
    const expenses = state.expenses.reduce((sum, e) => sum + e.amount, 0);
    const assets = state.assets.reduce((sum, a) => sum + a.value, 0);
    const cashPosition = income - expenses + assets;
    expect(cashPosition).toBe(6300);
  });
});
```

**Component Test**

```typescript
import { render, fireEvent } from '@testing-library/react-native';
import { AmountInput } from '../../components/ui/AmountInput';

describe('AmountInput', () => {
  it('formats input as currency', () => {
    const onChangeAmount = jest.fn();
    const { getByTestId } = render(
      <AmountInput value={0} onChangeAmount={onChangeAmount} testID="amount" />
    );

    fireEvent.changeText(getByTestId('amount'), '1234');
    expect(onChangeAmount).toHaveBeenCalledWith(1234);
  });

  it('prevents negative values', () => {
    const onChangeAmount = jest.fn();
    const { getByTestId } = render(
      <AmountInput value={0} onChangeAmount={onChangeAmount} testID="amount" />
    );

    fireEvent.changeText(getByTestId('amount'), '-50');
    expect(onChangeAmount).not.toHaveBeenCalled();
  });
});
```

### Coverage Goals

| Layer | Target | Priority |
|-------|--------|----------|
| Services | 90%+ | High — Core data operations |
| Selectors | 100% | High — Business logic |
| Utils | 100% | Medium — Formatters, date helpers |
| Components | 50%+ | Low — Focus on complex components |
| Screens | Manual | MVP — Dogfooding covers this |

## Coding Standards

Minimal but critical rules for AI agent development.

### Critical Rules

- **Type Everything:** All functions must have explicit parameter and return types
- **No Any:** Never use `any` type; use `unknown` if type is truly unknown
- **Services for Data:** All database operations go through service layer; never call SQLite directly from components
- **Store Actions:** All state mutations go through Zustand store actions; never modify state directly
- **Null over Undefined:** Use `null` for intentionally empty values; `undefined` only for optional params
- **Async/Await:** Always use async/await over .then() chains
- **Error Boundaries:** Wrap async operations in try/catch; surface errors to user appropriately

### Naming Conventions

| Element | Convention | Example |
|---------|------------|---------|
| Files (components) | PascalCase | `CashPositionCard.tsx` |
| Files (utilities) | camelCase | `formatters.ts` |
| Files (services) | camelCase | `expenseService.ts` |
| Components | PascalCase | `function ExpenseForm()` |
| Hooks | camelCase with `use` | `useAppStore`, `useDebounce` |
| Interfaces | PascalCase | `interface Expense` |
| Constants | SCREAMING_SNAKE | `const MAX_AMOUNT = 999999` |
| Database tables | snake_case | `category_id` |
| TypeScript props | camelCase | `categoryId` |

### File Structure Pattern

```typescript
import { View, Text } from 'react-native';
import { useAppStore } from '../stores/useAppStore';

interface Props {
  amount: number;
}

export function AmountDisplay({ amount }: Props) {
  return (
    <View>
      <Text>${amount.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
});
```

### Component Guidelines

- **One component per file:** Exception for tiny helper components
- **Props interface:** Always define Props interface for components with props
- **Destructure props:** `function Foo({ bar }: Props)` not `function Foo(props: Props)`
- **No inline styles:** Use StyleSheet.create() for all styles
- **Functional components only:** No class components

### Service Guidelines

- **Pure functions:** Services are stateless; take input, return output
- **Single responsibility:** One service per entity (expenseService, incomeService)
- **Return typed data:** Always return properly typed objects, not raw DB rows
- **Handle errors:** Let errors bubble up; store layer handles user feedback

## Development Setup

Local development environment and commands.

### Prerequisites

```bash
node --version    # v18.x or v20.x LTS
npm --version     # v9.x or v10.x

# iOS: Xcode 15+ (macOS only)
# Android: Android Studio with SDK 34+

npx expo --version
```

### Initial Setup

```bash
git clone <repository-url>
cd budget-tracker
npm install

npx expo start

npx expo start --ios      # iOS Simulator
npx expo start --android  # Android Emulator
```

### Development Commands

```bash
npm start                  # Start Expo development server

npm run ios                # Start iOS simulator
npm run android            # Start Android emulator

npm test                   # Run all tests
npm test -- --watch        # Watch mode
npm test -- --coverage     # With coverage report

npm run lint               # Run ESLint
npm run lint:fix           # Fix auto-fixable issues
npm run format             # Run Prettier
npm run typecheck          # TypeScript type checking

npx eas build --platform ios --profile preview
npx eas build --platform android --profile preview
```

### Package.json Scripts

```json
{
  "scripts": {
    "start": "expo start",
    "ios": "expo start --ios",
    "android": "expo start --android",
    "test": "jest",
    "lint": "eslint . --ext .ts,.tsx",
    "lint:fix": "eslint . --ext .ts,.tsx --fix",
    "format": "prettier --write \"**/*.{ts,tsx,json}\"",
    "typecheck": "tsc --noEmit"
  }
}
```

### Environment Configuration

No environment variables required for MVP (local-only storage).

### Recommended VS Code Extensions

- ESLint
- Prettier
- React Native Tools
- TypeScript Importer

## Epic-Story Architecture Mapping

How each PRD story maps to architectural components.

### Epic 1: Foundation & Core Data Model

#### Story 1.1: App Shell and Navigation
| Component | Files to Create |
|-----------|-----------------|
| Root Layout | `app/_layout.tsx` |
| Tab Navigator | `app/(tabs)/_layout.tsx` |
| Home Screen | `app/(tabs)/index.tsx` |
| Settings Screen | `app/(tabs)/settings.tsx` |
| Entries Screen (stub) | `app/(tabs)/entries.tsx` |
| Assets Screen (stub) | `app/(tabs)/assets.tsx` |
| Database Init | `services/database.ts` |
| Empty State | `components/ui/EmptyState.tsx` |

#### Story 1.2: Local Data Model and Persistence
| Component | Files to Create |
|-----------|-----------------|
| Type Definitions | `types/index.ts` |
| Category Service | `services/categoryService.ts` |
| Income Service | `services/incomeService.ts` |
| Expense Service | `services/expenseService.ts` |
| Asset Service | `services/assetService.ts` |
| App Store | `stores/useAppStore.ts` |
| UUID Utility | `utils/uuid.ts` |

---

### Epic 2: Daily Logging Workflows

#### Story 2.1: Categories/Pockets Management
| Component | Files to Create |
|-----------|-----------------|
| Categories List | `app/categories/index.tsx` |
| Edit Category | `app/categories/[id].tsx` |
| Category Form | `components/forms/CategoryForm.tsx` |
| Category List | `components/lists/CategoryList.tsx` |
| Category Item | `components/lists/CategoryItem.tsx` |

#### Story 2.2: Expense Entry
| Component | Files to Create |
|-----------|-----------------|
| Add Expense Screen | `app/add/expense.tsx` |
| Expense Form | `components/forms/ExpenseForm.tsx` |
| Amount Input | `components/ui/AmountInput.tsx` |
| Date Picker | `components/ui/DatePicker.tsx` |
| Store Actions | Update `stores/useAppStore.ts` |

#### Story 2.3: Income Entry
| Component | Files to Create |
|-----------|-----------------|
| Add Income Screen | `app/add/income.tsx` |
| Income Form | `components/forms/IncomeForm.tsx` |

#### Story 2.4: Manage Entries
| Component | Files to Create |
|-----------|-----------------|
| Entries List Screen | Update `app/(tabs)/entries.tsx` |
| Edit Expense | `app/edit/expense/[id].tsx` |
| Edit Income | `app/edit/income/[id].tsx` |
| Entry List | `components/lists/EntryList.tsx` |
| Entry Item | `components/lists/EntryItem.tsx` |

---

### Epic 3: Asset Tracking & Cash Position

#### Story 3.1: Asset Management
| Component | Files to Create |
|-----------|-----------------|
| Assets List Screen | Update `app/(tabs)/assets.tsx` |
| Add Asset Screen | `app/add-asset.tsx` |
| Edit Asset | `app/edit/asset/[id].tsx` |
| Asset Form | `components/forms/AssetForm.tsx` |
| Asset List | `components/lists/AssetList.tsx` |
| Asset Item | `components/lists/AssetItem.tsx` |

#### Story 3.2: Cash Position Calculation
| Component | Files to Create |
|-----------|-----------------|
| Home Screen | Update `app/(tabs)/index.tsx` |
| Cash Position Card | `components/home/CashPositionCard.tsx` |
| Quick Actions | `components/home/QuickActions.tsx` |
| Recent Entries | `components/home/RecentEntries.tsx` |
| Selectors | `stores/selectors.ts` |
| Formatters | `utils/formatters.ts` |

---

### Epic 4: Optional Summaries Screen

#### Story 4.1: Summary Screen
| Component | Files to Create |
|-----------|-----------------|
| Summary Screen | `app/summary.tsx` |
| Monthly Totals | `components/summary/MonthlyTotals.tsx` |
| Trend Comparison | `components/summary/TrendComparison.tsx` |
| Category Breakdown | `components/summary/CategoryBreakdown.tsx` |
| Summary Service | `services/summaryService.ts` |
| Date Utilities | `utils/dateUtils.ts` |

---

### Implementation Order

```mermaid
graph LR
    S1.1[Story 1.1<br>App Shell] --> S1.2[Story 1.2<br>Data Model]
    S1.2 --> S2.1[Story 2.1<br>Categories]
    S1.2 --> S2.3[Story 2.3<br>Income]
    S1.2 --> S3.1[Story 3.1<br>Assets]
    S2.1 --> S2.2[Story 2.2<br>Expenses]
    S2.2 --> S2.4[Story 2.4<br>Manage Entries]
    S2.3 --> S2.4
    S2.2 --> S3.2[Story 3.2<br>Cash Position]
    S2.3 --> S3.2
    S3.1 --> S3.2
    S2.2 --> S4.1[Story 4.1<br>Summary]
    S2.3 --> S4.1
```
