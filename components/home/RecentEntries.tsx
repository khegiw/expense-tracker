import { View, Text, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Layout } from '../../constants';
import { formatRelativeDate } from '../../utils/formatters';
import { useCurrency } from '../../hooks/useCurrency';
import { useRecentEntries } from '../../stores/selectors';
import { Card } from '../ui/Card';
import { useTheme } from '../../contexts/ThemeContext';

export function RecentEntries() {
  const entries = useRecentEntries(5);
  const { formatCurrency } = useCurrency();
  const { colors } = useTheme();

  if (entries.length === 0) {
    return null;
  }

  return (
    <Card>
      <Text style={[styles.title, { color: colors.text }]}>Recent Activity</Text>
      {entries.map((entry) => {
        const isIncome = entry.type === 'income';
        const icon = isIncome ? 'arrow-up' : 'arrow-down';
        const color = isIncome ? colors.success : colors.danger;

        return (
          <Pressable
            key={`${entry.type}-${entry.id}`}
            style={[styles.entry, { borderBottomColor: colors.border }]}
            onPress={() => router.push(`/edit/${entry.type}/${entry.id}`)}
          >
            <View style={[styles.iconContainer, { backgroundColor: `${color}20` }]}>
              <Ionicons name={icon} size={16} color={color} />
            </View>
            <View style={styles.details}>
              <Text style={[styles.notes, { color: colors.text }]}>{entry.notes || (isIncome ? 'Income' : 'Expense')}</Text>
              <Text style={[styles.date, { color: colors.textSecondary }]}>{formatRelativeDate(entry.date)}</Text>
            </View>
            <Text style={[styles.amount, { color }]}>
              {isIncome ? '+' : '-'}{formatCurrency(entry.amount)}
            </Text>
          </Pressable>
        );
      })}
    </Card>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: Layout.fontSize.md,
    fontWeight: '600',
    marginBottom: Layout.spacing.sm,
  },
  entry: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Layout.spacing.sm,
    borderBottomWidth: 1,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Layout.spacing.md,
  },
  details: {
    flex: 1,
  },
  notes: {
    fontSize: Layout.fontSize.sm,
  },
  date: {
    fontSize: Layout.fontSize.xs,
    marginTop: 2,
  },
  amount: {
    fontSize: Layout.fontSize.sm,
    fontWeight: '600',
  },
});
