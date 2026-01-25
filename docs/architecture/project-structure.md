# Project Structure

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

## Key Files

| File | Purpose |
|------|---------|
| `app/_layout.tsx` | Root layout with DatabaseProvider, store initialization |
| `stores/useAppStore.ts` | Single Zustand store for all app state |
| `services/database.ts` | SQLite connection and schema initialization |
| `types/index.ts` | All TypeScript interfaces exported from one place |
