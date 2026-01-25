import { FlatList, StyleSheet, View, Text } from 'react-native';
import { AssetItem } from './AssetItem';
import { EmptyState } from '../ui/EmptyState';
import { useCurrency } from '../../hooks/useCurrency';
import { Layout } from '../../constants';
import { useAppStore } from '../../stores/useAppStore';
import { useTheme } from '../../contexts/ThemeContext';

interface Props {
  onAssetPress: (id: string) => void;
}

export function AssetList({ onAssetPress }: Props) {
  const assets = useAppStore((state) => state.assets);
  const { formatCurrency } = useCurrency();
  const { colors } = useTheme();

  const totalValue = assets.reduce((sum, asset) => sum + asset.value, 0);

  if (assets.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <EmptyState icon="wallet-outline" message="No assets yet. Track your bank accounts, cash, and investments!" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={[styles.summary, { backgroundColor: colors.primary }]}>
        <Text style={styles.summaryLabel}>Total Assets</Text>
        <Text style={styles.summaryValue}>{formatCurrency(totalValue)}</Text>
      </View>

      <FlatList
        data={assets}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <AssetItem asset={item} onPress={() => onAssetPress(item.id)} />}
        contentContainerStyle={styles.content}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  summary: {
    padding: Layout.spacing.lg,
    borderRadius: Layout.borderRadius.md,
    margin: Layout.spacing.md,
    marginBottom: 0,
  },
  summaryLabel: {
    fontSize: Layout.fontSize.sm,
    color: '#ffffff',
    opacity: 0.9,
  },
  summaryValue: {
    fontSize: Layout.fontSize.xxl,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: Layout.spacing.xs,
  },
  content: {
    padding: 16,
  },
  emptyContainer: {
    flex: 1,
  },
});
