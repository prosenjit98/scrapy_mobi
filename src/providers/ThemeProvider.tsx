import React, { useEffect } from 'react';
import { Appearance } from 'react-native';
import { useThemeStore } from '@/store/theme';
import { useColorScheme as useNativeWindColorScheme } from 'nativewind';

type Props = { children: React.ReactNode };

export default function ThemeProvider({ children }: Props) {
  const { isDark } = useThemeStore();
  const { setColorScheme } = useNativeWindColorScheme();

  useEffect(() => {
    // apply theme to nativewind
    setColorScheme(isDark ? 'dark' : 'light');
    // also update RN appearance so other libs can read
    Appearance.setColorScheme?.(isDark ? 'dark' : 'light');
  }, [isDark, setColorScheme]);

  return <>{children}</>;
}
