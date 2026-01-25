import { useState, useEffect } from 'react';
import { View, StyleSheet, Text, Alert, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Layout } from '../../constants';
import { useAppStore } from '../../stores/useAppStore';
import { CategoryForm } from '../../components/forms/CategoryForm';
import { useTheme } from '../../contexts/ThemeContext';

export default function EditCategoryScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [isLoaded, setIsLoaded] = useState(false);
  const [initialName, setInitialName] = useState('');

  const categories = useAppStore((state) => state.categories);
  const deleteCategory = useAppStore((state) => state.deleteCategory);
  const loadCategories = useAppStore((state) => state.loadCategories);

  useEffect(() => {
    if (id && !isLoaded) {
      const category = categories.find((c) => c.id === id);
      if (category) {
        setInitialName(category.name);
        setIsLoaded(true);
      } else if (categories.length > 0) {
        Alert.alert('Error', 'Category not found');
        router.back();
      }
    }
  }, [id, categories, router, isLoaded]);

  const handleDelete = () => {
    Alert.alert('Delete Category', 'Are you sure you want to delete this category?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          if (id) {
            deleteCategory(id);
            loadCategories();
            router.back();
          }
        },
      },
    ]);
  };

  const handleSuccess = () => {
    loadCategories();
    router.back();
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={Layout.iconSize.lg} color={colors.text} />
        </Pressable>
        <Text style={[styles.title, { color: colors.text }]}>Edit Category</Text>
        <View style={styles.placeholder} />
      </View>

      {isLoaded && (
        <CategoryForm
          key={id}
          initialName={initialName}
          categoryId={id}
          onSuccess={handleSuccess}
          onCancel={handleCancel}
        />
      )}

      <View style={[styles.footer, { borderTopColor: colors.border }]}>
        <View style={styles.deleteButtonContainer}>
          <Text style={[styles.deleteButtonText, { color: colors.danger }]} onPress={handleDelete}>
            Delete Category
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.md,
    borderBottomWidth: 1,
  },
  backButton: {
    padding: Layout.spacing.xs,
  },
  title: {
    fontSize: Layout.fontSize.lg,
    fontWeight: 'bold',
  },
  placeholder: {
    width: 32,
  },
  footer: {
    padding: Layout.spacing.lg,
    borderTopWidth: 1,
    marginTop: 'auto',
  },
  deleteButtonContainer: {
    paddingVertical: Layout.spacing.md,
  },
  deleteButtonText: {
    fontSize: Layout.fontSize.md,
    fontWeight: '600',
    textAlign: 'center',
  },
});
