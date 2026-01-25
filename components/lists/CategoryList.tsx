import { FlatList, StyleSheet, View } from 'react-native';
import { CategoryItem } from './CategoryItem';
import { EmptyState } from '../ui/EmptyState';
import type { Category } from '../../types';

interface Props {
  categories: Category[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export function CategoryList({ categories, onEdit, onDelete }: Props) {
  if (categories.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <EmptyState icon="folder-outline" message="No categories yet. Create your first category!" />
      </View>
    );
  }

  return (
    <FlatList
      data={categories}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <CategoryItem category={item} onEdit={onEdit} onDelete={onDelete} />}
      contentContainerStyle={styles.content}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
  },
  emptyContainer: {
    flex: 1,
  },
});
