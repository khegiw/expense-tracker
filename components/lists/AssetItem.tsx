import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Layout } from '../../constants';
import { useCurrency } from '../../hooks/useCurrency';
import { useTheme } from '../../contexts/ThemeContext';
import type { Asset } from '../../types';

interface Props {
  asset: Asset;
  onPress: () => void;
}

export function AssetItem({ asset, onPress }: Props) {
  const { formatCurrency } = useCurrency();
  const { colors } = useTheme();
  return (
    <Pressable onPress={onPress} style={[styles.container, { backgroundColor: colors.card, shadowColor: colors.shadow }]}>
      <View style={[styles.iconContainer, { backgroundColor: `${colors.primary}20` }]}>
        <Ionicons name="wallet" size={Layout.iconSize.md} color={colors.primary} />
      </View>

      <View style={styles.details}>
        <Text style={[styles.name, { color: colors.text }]}>{asset.name}</Text>
        <Text style={[styles.value, { color: colors.textSecondary }]}>{formatCurrency(asset.value)}</Text>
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
  name: {
    fontSize: Layout.fontSize.md,
    fontWeight: '600',
  },
  value: {
    fontSize: Layout.fontSize.sm,
    marginTop: 2,
  },
});
