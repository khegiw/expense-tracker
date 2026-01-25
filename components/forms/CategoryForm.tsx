import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { Layout } from '../../constants';
import { useAppStore } from '../../stores/useAppStore';
import { useTheme } from '../../contexts/ThemeContext';

interface Props {
  initialName?: string;
  categoryId?: string;
  onSuccess: () => void;
  onCancel: () => void;
}

export function CategoryForm({ initialName = '', categoryId, onSuccess, onCancel }: Props) {
  const [name, setName] = useState(initialName);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const addCategory = useAppStore((state) => state.addCategory);
  const updateCategory = useAppStore((state) => state.updateCategory);
  const { colors } = useTheme();

  const handleSubmit = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Category name is required');
      return;
    }

    setIsSubmitting(true);

    try {
      if (categoryId) {
        const updated = updateCategory(categoryId, name.trim());
        if (!updated) {
          Alert.alert('Error', 'Category not found');
          setIsSubmitting(false);
          return;
        }
      } else {
        addCategory(name.trim());
      }
      onSuccess();
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to save category');
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.text }]}>Category Name</Text>
      <TextInput
        style={[styles.input, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text }]}
        value={name}
        onChangeText={setName}
        placeholder="Enter category name"
        placeholderTextColor={colors.textSecondary}
        autoFocus
        onSubmitEditing={handleSubmit}
      />

      <View style={styles.buttons}>
        <Pressable onPress={onCancel} style={[styles.button, styles.cancelButton, { backgroundColor: colors.backgroundAlt }]} disabled={isSubmitting}>
          <Text style={[styles.cancelButtonText, { color: colors.text }]}>Cancel</Text>
        </Pressable>
        <Pressable
          onPress={handleSubmit}
          style={[styles.button, styles.saveButton, { backgroundColor: colors.primary, opacity: (isSubmitting || !name.trim()) ? 0.5 : 1 }]}
          disabled={isSubmitting || !name.trim()}
        >
          <Text style={styles.saveButtonText}>{categoryId ? 'Update' : 'Save'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Layout.spacing.lg,
  },
  label: {
    fontSize: Layout.fontSize.sm,
    fontWeight: '600',
    marginBottom: Layout.spacing.sm,
  },
  input: {
    borderWidth: 1,
    borderRadius: Layout.borderRadius.md,
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.md,
    fontSize: Layout.fontSize.md,
    marginBottom: Layout.spacing.lg,
  },
  buttons: {
    flexDirection: 'row',
    gap: Layout.spacing.md,
    marginTop: Layout.spacing.sm,
  },
  button: {
    flex: 1,
    paddingVertical: Layout.spacing.md,
    borderRadius: Layout.borderRadius.md,
    alignItems: 'center',
  },
  cancelButton: {
  },
  saveButton: {
  },
  cancelButtonText: {
    fontSize: Layout.fontSize.md,
    fontWeight: '600',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: Layout.fontSize.md,
    fontWeight: '600',
  },
});
