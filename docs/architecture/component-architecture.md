# Component Architecture

## Screen Organization (Expo Router)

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

## Component Hierarchy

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

## Component Template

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

## Navigation Flow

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
