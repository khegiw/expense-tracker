# Coding Standards

Minimal but critical rules for AI agent development.

## Critical Rules

- **Type Everything:** All functions must have explicit parameter and return types
- **No Any:** Never use `any` type; use `unknown` if type is truly unknown
- **Services for Data:** All database operations go through service layer; never call SQLite directly from components
- **Store Actions:** All state mutations go through Zustand store actions; never modify state directly
- **Null over Undefined:** Use `null` for intentionally empty values; `undefined` only for optional params
- **Async/Await:** Always use async/await over .then() chains
- **Error Boundaries:** Wrap async operations in try/catch; surface errors to user appropriately

## Naming Conventions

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

## File Structure Pattern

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

## Component Guidelines

- **One component per file:** Exception for tiny helper components
- **Props interface:** Always define Props interface for components with props
- **Destructure props:** `function Foo({ bar }: Props)` not `function Foo(props: Props)`
- **No inline styles:** Use StyleSheet.create() for all styles
- **Functional components only:** No class components

## Service Guidelines

- **Pure functions:** Services are stateless; take input, return output
- **Single responsibility:** One service per entity (expenseService, incomeService)
- **Return typed data:** Always return properly typed objects, not raw DB rows
- **Handle errors:** Let errors bubble up; store layer handles user feedback
