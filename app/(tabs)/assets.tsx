import { StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Layout } from '../../constants';
import { AssetList } from '../../components/lists/AssetList';
import { useTheme } from '../../contexts/ThemeContext';

export default function AssetsScreen() {
  const { colors } = useTheme();
  const handleAssetPress = (id: string) => {
    router.push(`/edit/asset/${id}`);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.backgroundAlt }]}>
      <AssetList onAssetPress={handleAssetPress} />

      <Pressable style={[styles.addButton, { backgroundColor: colors.primary, shadowColor: colors.shadow }]} onPress={() => router.push('/add/asset')}>
        <Ionicons name="add" size={32} color="#ffffff" />
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
});
