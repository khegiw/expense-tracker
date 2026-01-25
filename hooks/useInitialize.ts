import { useEffect } from 'react';
import { useAppStore } from '../stores/useAppStore';
import { useSettingsStore } from '../stores/useSettingsStore';

export function useInitialize() {
  const loadAll = useAppStore((state) => state.loadAll);
  const loadSettings = useSettingsStore((state) => state.loadSettings);

  useEffect(() => {
    loadAll();
    loadSettings();
  }, [loadAll, loadSettings]);
}
