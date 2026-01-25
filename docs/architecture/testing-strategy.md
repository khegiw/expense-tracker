# Testing Strategy

Unit and integration testing approach for MVP.

## Testing Pyramid

```
        ┌─────────────┐
        │   Manual    │  ← Dogfooding validation
        ├─────────────┤
        │ Integration │  ← Service + Store tests
        ├─────────────┤
        │    Unit     │  ← Utils, formatters, selectors
        └─────────────┘
```

## Test Organization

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

## Test Examples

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

## Coverage Goals

| Layer | Target | Priority |
|-------|--------|----------|
| Services | 90%+ | High — Core data operations |
| Selectors | 100% | High — Business logic |
| Utils | 100% | Medium — Formatters, date helpers |
| Components | 50%+ | Low — Focus on complex components |
| Screens | Manual | MVP — Dogfooding covers this |
