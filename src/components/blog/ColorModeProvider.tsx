'use client';

import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { useTheme as useNextTheme } from 'next-themes';
import { buildTheme } from '@/theme/theme';

type Mode = 'light' | 'dark';

interface ColorModeValue {
  mode: Mode;
  toggle: () => void;
}

const ColorModeContext = createContext<ColorModeValue>({ mode: 'light', toggle: () => {} });

export function useColorMode() {
  return useContext(ColorModeContext);
}

export function AppProviders({ children }: { children: ReactNode }) {
  const { resolvedTheme, setTheme } = useNextTheme();
  const mode: Mode = resolvedTheme === 'dark' ? 'dark' : 'light';

  const value = useMemo<ColorModeValue>(
    () => ({ mode, toggle: () => setTheme(mode === 'dark' ? 'light' : 'dark') }),
    [mode, setTheme],
  );

  const muiTheme = useMemo(() => buildTheme(mode), [mode]);

  return (
    <ColorModeContext.Provider value={value}>
      <MuiThemeProvider theme={muiTheme}>
        <CssBaseline enableColorScheme />
        {children}
      </MuiThemeProvider>
    </ColorModeContext.Provider>
  );
}

// theme-color follows the mode (the browser chrome tint).
export function ThemeColorMeta() {
  const { mode } = useColorMode();
  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', mode === 'dark' ? '#161514' : '#ffffff');
  }, [mode]);
  return null;
}
