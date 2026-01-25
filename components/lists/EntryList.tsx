import { FlatList, StyleSheet, View } from 'react-native';
import { EntryItem } from './EntryItem';
import { EmptyState } from '../ui/EmptyState';
import type { Expense, Income } from '../../types';
import { useAppStore } from '../../stores/useAppStore';

interface Props {
  filter: 'all' | 'income' | 'expenses';
  onEntryPress: (type: 'income' | 'expense', id: string) => void;
}

export function EntryList({ filter, onEntryPress }: Props) {
  const expenses = useAppStore((state) => state.expenses);
  const income = useAppStore((state) => state.income);
  const categories = useAppStore((state) => state.categories);

  const getCategoryName = (categoryId: string): string => {
    const cat = categories.find((c) => c.id === categoryId);
    return cat?.name || 'Uncategorized';
  };

  let entries: Array<{ type: 'income' | 'expense'; data: Expense | Income; date: number }> = [];

  if (filter === 'all' || filter === 'income') {
    entries = entries.concat(income.map((i) => ({ type: 'income' as const, data: i, date: i.date })));
  }

  if (filter === 'all' || filter === 'expenses') {
    entries = entries.concat(expenses.map((e) => ({ type: 'expense' as const, data: e, date: e.date })));
  }

  entries.sort((a, b) => b.date - a.date);

  if (entries.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <EmptyState icon="receipt-outline" message="No entries yet. Start tracking your finances!" />
      </View>
    );
  }

  return (
    <FlatList
      data={entries}
      keyExtractor={(item) => `${item.type}-${item.data.id}`}
      renderItem={({ item }) => (
        <EntryItem
          entry={item.data}
          type={item.type}
          categoryName={item.type === 'expense' ? getCategoryName((item.data as Expense).categoryId) : undefined}
          onPress={() => onEntryPress(item.type, item.data.id)}
        />
      )}
      contentContainerStyle={styles.content}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
  },
  emptyContainer: {
    flex: 1,
  },
});
