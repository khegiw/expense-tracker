import { useEffect } from 'react';
import { View, StyleSheet, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Layout } from '../constants';
import { TransferForm } from '../components/forms/TransferForm';
import { useTheme } from '../contexts/ThemeContext';
import { useAppStore } from '../stores/useAppStore';

export default function TransferScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { fromAsset, toAsset } = useLocalSearchParams<{ fromAsset?: string; toAsset?: string }>();
  const loadAssets = useAppStore((state) => state.loadAssets);

  useEffect(() => {
    loadAssets();
  }, [loadAssets]);

  const handleSuccess = () => {
    router.push('/(tabs)/assets');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={Layout.iconSize.lg} color={colors.text} />
        </Pressable>
        <Text style={[styles.title, { color: colors.text }]}>Transfer Funds</Text>
        <View style={styles.placeholder} />
      </View>

      <TransferForm
        fromAssetId={fromAsset}
        toAssetId={toAsset}
        onSuccess={handleSuccess}
        onCancel={() => router.back()}
      />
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
});
