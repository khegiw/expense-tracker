# Data Models

Core data entities derived from PRD functional requirements (FR1-FR7).

## Category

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

## Income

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

## Expense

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

## Asset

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

## Entity Relationship Diagram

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

## Computed Values (Not Stored)

These are calculated at runtime, not persisted:

| Value | Formula |
|-------|---------|
| Total Income | `SUM(income.amount)` |
| Total Expenses | `SUM(expense.amount)` |
| Total Assets | `SUM(asset.value)` |
| Cash Position | `Total Income - Total Expenses + Total Assets` |
| Monthly Net | `Monthly Income - Monthly Expenses` |
