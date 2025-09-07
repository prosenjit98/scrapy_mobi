import { create } from 'zustand';
import { storage } from '@/storage/mmkv';

type ThemeState = {
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (val: boolean) => void;
};

// persist key in MMKV
export const useThemeStore = create<ThemeState>((set) => ({
  isDark: storage.getBoolean('isDark') ?? false,
  toggleTheme: () =>
    set((state) => {
      const newValue = !state.isDark;
      storage.set('isDark', newValue ? '1' : '0');
      return { isDark: newValue };
    }),
  setTheme: (val: boolean) => {
    storage.set('isDark', val ? '1' : '0');
    set({ isDark: val });
  },
}));
