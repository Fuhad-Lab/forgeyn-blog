import { createTheme, type ThemeOptions } from '@mui/material/styles';
import { light, dark, milkyElevation, shape } from './tokens';

// The Google Sans variable stack surfaces through CSS variables wired by
// next/font (see layout.tsx); the fallback chain mirrors arcforge.
const sansStack = 'var(--font-sans), "Google Sans Flex", Inter, system-ui, -apple-system, sans-serif';
const brandStack = 'var(--font-brand), "Space Grotesk", sans-serif';
const monoStack = 'var(--font-mono), "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';

const baseTypography = {
  fontFamily: sansStack,
  htmlFontSize: 16,
  h1: { fontFamily: brandStack, fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.12 },
  h2: { fontFamily: sansStack, fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.18 },
  h3: { fontFamily: sansStack, fontWeight: 600, lineHeight: 1.25 },
  h4: { fontFamily: sansStack, fontWeight: 600, lineHeight: 1.3 },
  h5: { fontFamily: sansStack, fontWeight: 600, lineHeight: 1.35 },
  h6: { fontFamily: sansStack, fontWeight: 600, lineHeight: 1.4 },
  subtitle1: { fontFamily: sansStack, fontWeight: 500, lineHeight: 1.5 },
  subtitle2: { fontFamily: sansStack, fontWeight: 500, lineHeight: 1.5 },
  body1: { fontFamily: sansStack, lineHeight: 1.65 },
  body2: { fontFamily: sansStack, lineHeight: 1.6 },
  button: { fontFamily: sansStack, fontWeight: 600, letterSpacing: 0, textTransform: 'none' as const },
  caption: { fontFamily: sansStack, lineHeight: 1.4 },
  overline: { fontFamily: sansStack, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' as const },
};

function options(mode: 'light' | 'dark'): ThemeOptions {
  const t = mode === 'light' ? light : dark;
  return {
    palette: {
      mode,
      primary: { main: t.blue, dark: t.blueHover, light: t.blueContainer, contrastText: mode === 'light' ? '#FFFFFF' : '#161514' },
      background: { default: t.canvas, paper: t.paper },
      text: { primary: t.ink, secondary: t.inkSoft, disabled: t.inkSoft },
      divider: t.hairline,
    },
    typography: baseTypography,
    shape: { borderRadius: shape.action },
    shadows: milkyElevation as unknown as ThemeOptions['shadows'],
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: { backgroundColor: t.canvas },
        },
      },
      MuiCard: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            borderRadius: shape.card,
            border: `1px solid ${t.hairline}`,
            backgroundImage: 'none',
            transition: 'box-shadow 180ms ease, border-color 180ms ease, transform 180ms ease',
          },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { borderRadius: shape.action },
          sizeLarge: { padding: '12px 28px' },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: { borderRadius: shape.pill, fontWeight: 600, letterSpacing: '0.02em' },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: { root: { borderRadius: shape.action } },
      },
      MuiTooltip: {
        styleOverrides: { tooltip: { fontFamily: sansStack } },
      },
    },
  };
}

export function buildTheme(mode: 'light' | 'dark') {
  return createTheme(options(mode));
}

export const fontStacks = { sans: sansStack, brand: brandStack, mono: monoStack };
