import { useState } from 'react';
import { View, StyleSheet, Pressable, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Layout } from '../../constants';
import { EntryList } from '../../components/lists/EntryList';
import { useTheme } from '../../contexts/ThemeContext';

type Filter = 'all' | 'income' | 'expenses';

export default function EntriesScreen() {
  const [filter, setFilter] = useState<Filter>('all');
  const { colors } = useTheme();

  const handleEntryPress = (type: 'income' | 'expense', id: string) => {
    router.push(`/edit/${type}/${id}`);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.backgroundAlt }]}>
      <View style={[styles.filters, { backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <FilterButton title="All" active={filter === 'all'} onPress={() => setFilter('all')} colors={colors} />
        <FilterButton title="Income" active={filter === 'income'} onPress={() => setFilter('income')} colors={colors} />
        <FilterButton title="Expenses" active={filter === 'expenses'} onPress={() => setFilter('expenses')} colors={colors} />
      </View>

      <EntryList filter={filter} onEntryPress={handleEntryPress} />
    </SafeAreaView>
  );
}

function FilterButton({ title, active, onPress, colors }: { title: string; active: boolean; onPress: () => void; colors: any }) {
  return (
    <Pressable
      style={[styles.filterButton, { backgroundColor: colors.backgroundAlt }, active && { backgroundColor: colors.primary }]}
      onPress={onPress}
    >
      <Text style={[styles.filterButtonText, { color: colors.text }, active && { color: '#ffffff' }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  filters: {
    flexDirection: 'row',
    padding: Layout.spacing.md,
    gap: Layout.spacing.sm,
    borderBottomWidth: 1,
  },
  filterButton: {
    flex: 1,
    paddingVertical: Layout.spacing.sm,
    paddingHorizontal: Layout.spacing.md,
    borderRadius: Layout.borderRadius.md,
    alignItems: 'center',
  },
  filterButtonText: {
    fontSize: Layout.fontSize.sm,
    fontWeight: '600',
  },
});
