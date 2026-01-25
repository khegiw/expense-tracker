import { create } from 'zustand';
import * as settingsService from '../services/settingsService';
import type { ThemePreference } from '../constants/colors';

interface SettingsState {
  currency: string;
  theme: ThemePreference;
  loadSettings: () => void;
  setCurrency: (currency: string) => void;
  setTheme: (theme: ThemePreference) => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  currency: 'IDR',
  theme: 'system',

  loadSettings: () => {
    const currency = settingsService.getCurrency();
    const theme = settingsService.getTheme();
    set({ currency, theme });
  },

  setCurrency: (currency) => {
    settingsService.setCurrency(currency);
    set({ currency });
  },

  setTheme: (theme) => {
    settingsService.setTheme(theme);
    set({ theme });
  },
}));
