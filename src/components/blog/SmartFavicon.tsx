'use client';

import { useEffect } from 'react';
import { useColorMode } from './ColorModeProvider';

// Theme-aware favicon, the Studio's rule: light mode shows a black f on
// a white environment; dark mode shows the Forge-blue f with no
// environment at all. The layout's media-split PNG links cover the
// pre-hydration / no-JS frames; after hydration this component owns the
// links and re-swaps them on every theme change so the tab icon
// follows the site theme live.
const LIGHT_SVG = '/brand/forge-favicon-light.svg';
const DARK_SVG = '/brand/forge-favicon-dark.svg';
const LIGHT_PNG = '/brand/forge-icon-192-light.png';
const DARK_PNG = '/brand/forge-icon-192-dark.png';

export function SmartFavicon() {
  const { mode } = useColorMode();

  useEffect(() => {
    const svg = mode === 'dark' ? DARK_SVG : LIGHT_SVG;
    const png = mode === 'dark' ? DARK_PNG : LIGHT_PNG;
    document.querySelectorAll<HTMLLinkElement>('link[rel="icon"]').forEach((link) => {
      link.remove();
    });
    for (const href of [png, svg]) {
      const link = document.createElement('link');
      link.rel = 'icon';
      link.href = href;
      if (href.endsWith('.png')) link.sizes = '192x192';
      document.head.appendChild(link);
    }
  }, [mode]);

  return null;
}
