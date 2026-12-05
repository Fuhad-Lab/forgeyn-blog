// THE GEMINI FONT LAW (owner mandate 2026-11-29): Google Sans Flex — the
// variable 300–800 face — self-hosted as --font-sans. The brand lockup
// and display numerals stay Space Grotesk (--font-brand); terminal and
// code stay JetBrains Mono (--font-mono).
import localFont from 'next/font/local';

export const googleSans = localFont({
  src: '../../public/fonts/google-sans-flex-var.woff2',
  variable: '--font-sans',
  display: 'swap',
  weight: '300 800',
});

export const spaceGrotesk = localFont({
  src: [
    { path: '../../public/fonts/space-grotesk-500.woff2', weight: '500', style: 'normal' },
    { path: '../../public/fonts/space-grotesk-600.woff2', weight: '600', style: 'normal' },
    { path: '../../public/fonts/space-grotesk-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-brand',
  display: 'swap',
});

export const jetbrainsMono = localFont({
  src: [
    { path: '../../public/fonts/jetbrains-mono-400.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/jetbrains-mono-500.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-mono',
  display: 'swap',
});
