import { useState, useEffect } from 'react';
import { View, Text, Alert, ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Layout } from '../../constants';
import { useAppStore } from '../../stores/useAppStore';
import { AmountInput } from '../ui/AmountInput';
import { DatePicker } from '../ui/DatePicker';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { AssetPicker } from '../ui/AssetPicker';
import { useTheme } from '../../contexts/ThemeContext';

interface Props {
  id?: string;
  initialAmount?: string;
  initialDate?: number;
  initialNotes?: string;
  initialAssetId?: string | null;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function IncomeForm({
  id,
  initialAmount = '',
  initialDate,
  initialNotes = '',
  initialAssetId = null,
  onSuccess,
  onCancel
}: Props) {
  const router = useRouter();
  const { colors } = useTheme();
  const addIncome = useAppStore((state) => state.addIncome);
  const updateIncome = useAppStore((state) => state.updateIncome);

  const [amount, setAmount] = useState(initialAmount);
  const [date, setDate] = useState(initialDate || Date.now());
  const [notes, setNotes] = useState(initialNotes);
  const [assetId, setAssetId] = useState<string | null>(initialAssetId);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEdit, setIsEdit] = useState(!!initialAmount);

  useEffect(() => {
    if (initialAmount) {
      setAmount(initialAmount);
      setIsEdit(true);
    }
    if (initialDate) setDate(initialDate);
    if (initialNotes) setNotes(initialNotes);
    if (initialAssetId !== undefined) setAssetId(initialAssetId);
  }, [initialAmount, initialDate, initialNotes, initialAssetId]);

  const handleSubmit = () => {
    const amountValue = parseFloat(amount);

    if (!amount || isNaN(amountValue) || amountValue <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    if (isEdit && !id) {
      Alert.alert('Error', 'Missing income ID');
      return;
    }

    setIsSubmitting(true);

    try {
      if (isEdit && id) {
        updateIncome(id, amountValue, date, notes.trim() || null, assetId);
      } else {
        addIncome(amountValue, date, notes.trim() || null, assetId);
      }
      onSuccess?.();
      if (!onCancel) router.back();
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to save income');
      setIsSubmitting(false);
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <AmountInput label="Amount" value={amount} onChangeText={setAmount} />

        <AssetPicker label="Add to Asset (optional)" value={assetId} onChange={setAssetId} />

        <DatePicker label="Date" value={date} onChange={setDate} />

        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Notes (optional)</Text>
          <Input
            label=""
            value={notes}
            onChangeText={setNotes}
            placeholder="Add any notes..."
          />
        </View>

        <View style={styles.buttonRow}>
          {onCancel && (
            <Button title="Cancel" onPress={onCancel} variant="secondary" />
          )}
          <Button title={isEdit ? 'Update' : 'Save Income'} onPress={handleSubmit} disabled={isSubmitting} />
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
  label: {
    fontSize: Layout.fontSize.sm,
    fontWeight: '600',
    marginBottom: Layout.spacing.xs,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: Layout.spacing.md,
    marginTop: Layout.spacing.md,
  },
});
