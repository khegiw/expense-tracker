import { useState } from 'react';
import { View, StyleSheet, Pressable, Text, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Layout } from '../../constants';
import { useAppStore } from '../../stores/useAppStore';
import { CategoryList } from '../../components/lists/CategoryList';
import { CategoryForm } from '../../components/forms/CategoryForm';
import { useTheme } from '../../contexts/ThemeContext';

export default function CategoriesScreen() {
  const [showAddModal, setShowAddModal] = useState(false);
  const categories = useAppStore((state) => state.categories);
  const loadCategories = useAppStore((state) => state.loadCategories);
  const deleteCategory = useAppStore((state) => state.deleteCategory);
  const { colors } = useTheme();

  const handleEdit = (id: string) => {
    router.push(`/categories/${id}`);
  };

  const handleDelete = (id: string) => {
    deleteCategory(id);
    loadCategories();
  };

  const handleAddSuccess = () => {
    setShowAddModal(false);
    loadCategories();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.backgroundAlt }]}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={Layout.iconSize.lg} color={colors.text} />
        </Pressable>
        <Text style={[styles.title, { color: colors.text }]}>Categories</Text>
        <View style={styles.placeholder} />
      </View>
      <CategoryList categories={categories} onEdit={handleEdit} onDelete={handleDelete} />

      <Pressable style={[styles.addButton, { backgroundColor: colors.primary, shadowColor: colors.shadow }]} onPress={() => setShowAddModal(true)}>
        <Ionicons name="add" size={32} color="#ffffff" />
      </Pressable>

      <Modal visible={showAddModal} animationType="slide" presentationStyle="pageSheet">
        <View style={[styles.modalContainer, { backgroundColor: colors.background }]}>
          <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
            <Text style={[styles.modalTitle, { color: colors.text }]}>New Category</Text>
          </View>
          <CategoryForm onSuccess={handleAddSuccess} onCancel={() => setShowAddModal(false)} />
        </View>
      </Modal>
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
  addButton: {
    position: 'absolute',
    bottom: Layout.spacing.xl,
    right: Layout.spacing.xl,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    padding: Layout.spacing.lg,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: Layout.fontSize.xl,
    fontWeight: 'bold',
  },
});
