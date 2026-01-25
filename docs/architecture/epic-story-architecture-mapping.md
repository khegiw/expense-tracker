# Epic-Story Architecture Mapping

How each PRD story maps to architectural components.

## Epic 1: Foundation & Core Data Model

### Story 1.1: App Shell and Navigation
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

### Story 1.2: Local Data Model and Persistence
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

## Epic 2: Daily Logging Workflows

### Story 2.1: Categories/Pockets Management
| Component | Files to Create |
|-----------|-----------------|
| Categories List | `app/categories/index.tsx` |
| Edit Category | `app/categories/[id].tsx` |
| Category Form | `components/forms/CategoryForm.tsx` |
| Category List | `components/lists/CategoryList.tsx` |
| Category Item | `components/lists/CategoryItem.tsx` |

### Story 2.2: Expense Entry
| Component | Files to Create |
|-----------|-----------------|
| Add Expense Screen | `app/add/expense.tsx` |
| Expense Form | `components/forms/ExpenseForm.tsx` |
| Amount Input | `components/ui/AmountInput.tsx` |
| Date Picker | `components/ui/DatePicker.tsx` |
| Store Actions | Update `stores/useAppStore.ts` |

### Story 2.3: Income Entry
| Component | Files to Create |
|-----------|-----------------|
| Add Income Screen | `app/add/income.tsx` |
| Income Form | `components/forms/IncomeForm.tsx` |

### Story 2.4: Manage Entries
| Component | Files to Create |
|-----------|-----------------|
| Entries List Screen | Update `app/(tabs)/entries.tsx` |
| Edit Expense | `app/edit/expense/[id].tsx` |
| Edit Income | `app/edit/income/[id].tsx` |
| Entry List | `components/lists/EntryList.tsx` |
| Entry Item | `components/lists/EntryItem.tsx` |

---

## Epic 3: Asset Tracking & Cash Position

### Story 3.1: Asset Management
| Component | Files to Create |
|-----------|-----------------|
| Assets List Screen | Update `app/(tabs)/assets.tsx` |
| Add Asset Screen | `app/add-asset.tsx` |
| Edit Asset | `app/edit/asset/[id].tsx` |
| Asset Form | `components/forms/AssetForm.tsx` |
| Asset List | `components/lists/AssetList.tsx` |
| Asset Item | `components/lists/AssetItem.tsx` |

### Story 3.2: Cash Position Calculation
| Component | Files to Create |
|-----------|-----------------|
| Home Screen | Update `app/(tabs)/index.tsx` |
| Cash Position Card | `components/home/CashPositionCard.tsx` |
| Quick Actions | `components/home/QuickActions.tsx` |
| Recent Entries | `components/home/RecentEntries.tsx` |
| Selectors | `stores/selectors.ts` |
| Formatters | `utils/formatters.ts` |

---

## Epic 4: Optional Summaries Screen

### Story 4.1: Summary Screen
| Component | Files to Create |
|-----------|-----------------|
| Summary Screen | `app/summary.tsx` |
| Monthly Totals | `components/summary/MonthlyTotals.tsx` |
| Trend Comparison | `components/summary/TrendComparison.tsx` |
| Category Breakdown | `components/summary/CategoryBreakdown.tsx` |
| Summary Service | `services/summaryService.ts` |
| Date Utilities | `utils/dateUtils.ts` |

---

## Implementation Order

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
