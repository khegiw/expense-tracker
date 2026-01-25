import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Layout } from '../../constants';
import { useTheme } from '../../contexts/ThemeContext';
import type { Category } from '../../types';

interface Props {
  category: Category;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export function CategoryItem({ category, onEdit, onDelete }: Props) {
  const { colors } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.card, shadowColor: colors.shadow }]}>
      <Text style={[styles.name, { color: colors.text }]}>{category.name}</Text>
      <View style={styles.actions}>
        <Pressable onPress={() => onEdit(category.id)} style={styles.iconButton}>
          <Ionicons name="pencil" size={Layout.iconSize.md} color={colors.primary} />
        </Pressable>
        <Pressable onPress={() => onDelete(category.id)} style={styles.iconButton}>
          <Ionicons name="trash" size={Layout.iconSize.md} color={colors.danger} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.lg,
    borderRadius: Layout.borderRadius.md,
    marginBottom: Layout.spacing.sm,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  name: {
    fontSize: Layout.fontSize.md,
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    gap: Layout.spacing.md,
  },
  iconButton: {
    padding: Layout.spacing.xs,
  },
});
