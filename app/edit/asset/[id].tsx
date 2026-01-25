import { useState, useEffect } from 'react';
import { View, StyleSheet, Text, Alert, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Layout } from '../../../constants';
import { useAppStore } from '../../../stores/useAppStore';
import { AssetForm } from '../../../components/forms/AssetForm';
import { useTheme } from '../../../contexts/ThemeContext';

export default function EditAssetScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [isLoaded, setIsLoaded] = useState(false);
  const [initialData, setInitialData] = useState<{ name: string; value: string }>({
    name: '',
    value: '',
  });

  const assets = useAppStore((state) => state.assets);
  const deleteAsset = useAppStore((state) => state.deleteAsset);
  const loadAssets = useAppStore((state) => state.loadAssets);

  useEffect(() => {
    if (id && !isLoaded) {
      const asset = assets.find((a) => a.id === id);
      if (asset) {
        setInitialData({
          name: asset.name,
          value: asset.value.toString(),
        });
        setIsLoaded(true);
      } else if (assets.length > 0) {
        Alert.alert('Error', 'Asset not found');
        router.back();
      }
    }
  }, [id, assets, router, isLoaded]);

  const handleDelete = () => {
    Alert.alert('Delete Asset', 'Are you sure you want to delete this asset?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          if (id) {
            deleteAsset(id);
            loadAssets();
            router.back();
          }
        },
      },
    ]);
  };

  const handleSuccess = () => {
    loadAssets();
    router.back();
  };

  const handleTransfer = () => {
    router.push(`/transfer?fromAsset=${id}`);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={Layout.iconSize.lg} color={colors.text} />
        </Pressable>
        <Text style={[styles.title, { color: colors.text }]}>Edit Asset</Text>
        <View style={styles.placeholder} />
      </View>

      {isLoaded && (
        <AssetForm
          key={id}
          id={id}
          initialName={initialData.name}
          initialValue={initialData.value}
          onSuccess={handleSuccess}
          onCancel={() => router.back()}
        />
      )}

      <View style={[styles.footer, { borderTopColor: colors.border }]}>
        <Pressable onPress={handleTransfer} style={styles.transferButton}>
          <Ionicons name="swap-horizontal" size={Layout.iconSize.md} color={colors.primary} />
          <Text style={[styles.transferButtonText, { color: colors.primary }]}>Transfer Funds</Text>
        </Pressable>
        <Text style={[styles.deleteButtonText, { color: colors.danger }]} onPress={handleDelete}>
          Delete Asset
        </Text>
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
  transferButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Layout.spacing.xs,
    paddingVertical: Layout.spacing.md,
    marginBottom: Layout.spacing.sm,
  },
  transferButtonText: {
    fontSize: Layout.fontSize.md,
    fontWeight: '600',
  },
  deleteButtonText: {
    fontSize: Layout.fontSize.md,
    fontWeight: '600',
    textAlign: 'center',
  },
});
