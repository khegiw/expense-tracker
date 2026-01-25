# Database Schema

SQLite schema implementation for expo-sqlite.

## Schema Definition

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

## Database Initialization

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

## Common Queries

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
