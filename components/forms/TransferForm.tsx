import { useState } from 'react';
import { View, Alert, ScrollView, StyleSheet, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Layout } from '../../constants';
import { useAppStore } from '../../stores/useAppStore';
import { AmountInput } from '../ui/AmountInput';
import { Button } from '../ui/Button';
import { useTheme } from '../../contexts/ThemeContext';
import { useCurrency } from '../../hooks/useCurrency';

interface Props {
  fromAssetId?: string;
  toAssetId?: string;
  initialAmount?: string;
  onSuccess?: () => void;
  onCancel?: () => void;
}

interface AssetOption {
  id: string;
  name: string;
  value: number;
}

export function TransferForm({ fromAssetId, toAssetId, initialAmount = '', onSuccess, onCancel }: Props) {
  const { colors } = useTheme();
  const { formatCurrency } = useCurrency();
  const assets = useAppStore((state) => state.assets);
  const addTransfer = useAppStore((state) => state.addTransfer);

  const [sourceId, setSourceId] = useState<string | null>(fromAssetId ?? null);
  const [destinationId, setDestinationId] = useState<string | null>(toAssetId ?? null);
  const [amount, setAmount] = useState(initialAmount);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sourceAsset = assets.find((a) => a.id === sourceId);
  const destAsset = assets.find((a) => a.id === destinationId);

  const handleSubmit = () => {
    const amountNum = parseFloat(amount);

    if (!sourceId) {
      Alert.alert('Error', 'Please select a source asset');
      return;
    }

    if (!destinationId) {
      Alert.alert('Error', 'Please select a destination asset');
      return;
    }

    if (sourceId === destinationId) {
      Alert.alert('Error', 'Source and destination assets must be different');
      return;
    }

    if (!amount || isNaN(amountNum) || amountNum <= 0) {
      Alert.alert('Error', 'Please enter a valid transfer amount');
      return;
    }

    if (sourceAsset && sourceAsset.value < amountNum) {
      Alert.alert(
        'Error',
        `Insufficient balance. Source asset has ${formatCurrency(sourceAsset.value)}`
      );
      return;
    }

    setIsSubmitting(true);

    try {
      addTransfer(sourceId, destinationId, amountNum);
      onSuccess?.();
      if (!onCancel) {
        setAmount('');
        setSourceId(null);
        setDestinationId(null);
      }
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to create transfer');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderAssetOption = (asset: AssetOption, isSelected: boolean, onSelect: () => void) => (
    <Pressable
      key={asset.id}
      style={[
        styles.assetOption,
        { backgroundColor: colors.background, borderColor: colors.border },
        isSelected && { backgroundColor: colors.primary, borderColor: colors.primary },
      ]}
      onPress={onSelect}
    >
      <Ionicons name="wallet" size={Layout.iconSize.sm} color={isSelected ? colors.textInverse : colors.primary} />
      <View style={styles.assetInfo}>
        <Text style={[styles.assetName, { color: isSelected ? colors.textInverse : colors.text }]}>
          {asset.name}
        </Text>
        <Text
          style={[
            styles.assetBalance,
            { color: isSelected ? colors.textInverse : colors.textSecondary, opacity: isSelected ? 0.8 : 1 },
          ]}
        >
          {formatCurrency(asset.value)}
        </Text>
      </View>
    </Pressable>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.text }]}>From</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.assetScroll}>
            {assets.map((asset) =>
              renderAssetOption(asset, sourceId === asset.id, () => setSourceId(asset.id))
            )}
          </ScrollView>
          {assets.length === 0 && (
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              No assets available. Add assets in the Assets tab.
            </Text>
          )}
        </View>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.text }]}>To</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.assetScroll}>
            {assets
              .filter((a) => a.id !== sourceId)
              .map((asset) =>
                renderAssetOption(asset, destinationId === asset.id, () => setDestinationId(asset.id))
              )}
          </ScrollView>
          {assets.filter((a) => a.id !== sourceId).length === 0 && (
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              No destination assets available.
            </Text>
          )}
        </View>

        <AmountInput label="Transfer Amount" value={amount} onChangeText={setAmount} />

        {sourceAsset && destAsset && amount && (
          <View style={[styles.summary, { backgroundColor: colors.backgroundAlt }]}>
            <Text style={[styles.summaryText, { color: colors.text }]}>
              Transfer {formatCurrency(parseFloat(amount) || 0)} from {sourceAsset.name} to {destAsset.name}
            </Text>
          </View>
        )}

        <View style={styles.buttonRow}>
          {onCancel && <Button title="Cancel" onPress={onCancel} variant="secondary" />}
          <Button title="Transfer" onPress={handleSubmit} disabled={isSubmitting} flex />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: Layout.spacing.lg,
  },
  section: {
    marginBottom: Layout.spacing.md,
  },
  sectionLabel: {
    fontSize: Layout.fontSize.sm,
    fontWeight: '600',
    marginBottom: Layout.spacing.xs,
  },
  assetScroll: {
    flexGrow: 0,
  },
  assetOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Layout.spacing.xs,
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.sm,
    borderRadius: Layout.borderRadius.md,
    borderWidth: 1,
    marginRight: Layout.spacing.sm,
  },
  assetInfo: {
    flex: 1,
  },
  assetName: {
    fontSize: Layout.fontSize.sm,
    fontWeight: '500',
  },
  assetBalance: {
    fontSize: Layout.fontSize.xs,
  },
  emptyText: {
    fontSize: Layout.fontSize.sm,
    fontStyle: 'italic',
    marginTop: Layout.spacing.xs,
  },
  divider: {
    height: 1,
    marginVertical: Layout.spacing.md,
  },
  summary: {
    padding: Layout.spacing.md,
    borderRadius: Layout.borderRadius.md,
    marginBottom: Layout.spacing.lg,
  },
  summaryText: {
    fontSize: Layout.fontSize.sm,
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: Layout.spacing.md,
    marginTop: Layout.spacing.lg,
  },
});
