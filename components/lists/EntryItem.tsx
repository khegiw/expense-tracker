import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Layout } from '../../constants';
import { formatRelativeDate } from '../../utils/formatters';
import { useCurrency } from '../../hooks/useCurrency';
import { useTheme } from '../../contexts/ThemeContext';
import type { Expense, Income } from '../../types';

type Entry = Expense | Income;

interface Props {
  entry: Entry;
  type: 'income' | 'expense';
  categoryName?: string;
  onPress: () => void;
}

export function EntryItem({ entry, type, categoryName, onPress }: Props) {
  const { formatCurrency } = useCurrency();
  const { colors } = useTheme();
  const isIncome = type === 'income';
  const icon = isIncome ? 'trending-up' : 'trending-down';
  const color = isIncome ? colors.success : colors.danger;

  return (
    <Pressable onPress={onPress} style={[styles.container, { backgroundColor: colors.card, shadowColor: colors.shadow }]}>
      <View style={[styles.iconContainer, { backgroundColor: `${color}20` }]}>
        <Ionicons name={icon} size={Layout.iconSize.md} color={color} />
      </View>

      <View style={styles.details}>
        <View style={styles.row}>
          <Text style={[styles.category, { color: colors.text }]}>{isIncome ? 'Income' : categoryName || 'Uncategorized'}</Text>
          <Text style={[styles.amount, { color }]}>{formatCurrency(entry.amount)}</Text>
        </View>
        <Text style={[styles.date, { color: colors.textSecondary }]}>{formatRelativeDate(entry.date)}</Text>
      </View>

      <Ionicons name="chevron-forward" size={Layout.iconSize.md} color={colors.textSecondary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.lg,
    borderRadius: Layout.borderRadius.md,
    marginBottom: Layout.spacing.sm,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Layout.spacing.md,
  },
  details: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  category: {
    fontSize: Layout.fontSize.md,
    fontWeight: '600',
  },
  amount: {
    fontSize: Layout.fontSize.md,
    fontWeight: 'bold',
  },
  date: {
    fontSize: Layout.fontSize.sm,
    marginTop: 2,
  },
});
