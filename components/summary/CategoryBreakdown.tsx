import { View, Text, StyleSheet } from 'react-native';
import { Layout } from '../../constants';
import { useCurrency } from '../../hooks/useCurrency';
import { Card } from '../ui/Card';
import { useTheme } from '../../contexts/ThemeContext';
import type { CategoryBreakdown } from '../../services/summaryService';

interface Props {
  breakdown: CategoryBreakdown[];
}

export function CategoryBreakdownCard({ breakdown }: Props) {
  const { formatCurrency } = useCurrency();
  const { colors } = useTheme();
  if (breakdown.length === 0) {
    return null;
  }

  return (
    <Card>
      <Text style={[styles.title, { color: colors.text }]}>By Category</Text>

      {breakdown.map((item) => (
        <View key={item.categoryId} style={[styles.row, { borderBottomColor: colors.border }]}>
          <Text style={[styles.category, { color: colors.text }]}>{item.categoryName}</Text>
          <View style={styles.amountContainer}>
            <Text style={[styles.amount, { color: colors.text }]}>{formatCurrency(item.total)}</Text>
            <Text style={[styles.percentage, { color: colors.textSecondary }]}>{item.percentage.toFixed(0)}%</Text>
          </View>
        </View>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: Layout.fontSize.md,
    fontWeight: '600',
    marginBottom: Layout.spacing.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Layout.spacing.xs,
    borderBottomWidth: 1,
  },
  category: {
    fontSize: Layout.fontSize.sm,
    flex: 1,
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: Layout.fontSize.sm,
    fontWeight: '600',
  },
  percentage: {
    fontSize: Layout.fontSize.xs,
    marginLeft: Layout.spacing.xs,
  },
});
