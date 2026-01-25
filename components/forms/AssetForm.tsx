import { useState } from 'react';
import { View, Alert, ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Layout } from '../../constants';
import { useAppStore } from '../../stores/useAppStore';
import { Input } from '../ui/Input';
import { AmountInput } from '../ui/AmountInput';
import { Button } from '../ui/Button';
import { useTheme } from '../../contexts/ThemeContext';

interface Props {
  id?: string;
  initialName?: string;
  initialValue?: string;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function AssetForm({ id, initialName = '', initialValue = '', onSuccess, onCancel }: Props) {
  const router = useRouter();
  const { colors } = useTheme();
  const addAsset = useAppStore((state) => state.addAsset);
  const updateAsset = useAppStore((state) => state.updateAsset);

  const [name, setName] = useState(initialName);
  const [value, setValue] = useState(initialValue);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isEdit = !!initialName;

  const handleSubmit = () => {
    const valueNum = parseFloat(value);

    if (!name.trim()) {
      Alert.alert('Error', 'Asset name is required');
      return;
    }

    if (!value || isNaN(valueNum) || valueNum < 0) {
      Alert.alert('Error', 'Please enter a valid value');
      return;
    }

    if (isEdit && !id) {
      Alert.alert('Error', 'Missing asset ID');
      return;
    }

    setIsSubmitting(true);

    try {
      if (isEdit && id) {
        updateAsset(id, name.trim(), valueNum);
      } else {
        addAsset(name.trim(), valueNum);
      }
      onSuccess?.();
      if (!onCancel) router.back();
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to save asset');
      setIsSubmitting(false);
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Input
          label="Asset Name"
          value={name}
          onChangeText={setName}
          placeholder="e.g., Savings Account"
          autoFocus
        />

        <AmountInput label="Current Value" value={value} onChangeText={setValue} />

        <View style={styles.buttonRow}>
          {onCancel && <Button title="Cancel" onPress={onCancel} variant="secondary" />}
          <Button title={isEdit ? 'Update' : 'Save Asset'} onPress={handleSubmit} disabled={isSubmitting} />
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
  buttonRow: {
    flexDirection: 'row',
    gap: Layout.spacing.md,
    marginTop: Layout.spacing.lg,
  },
});
