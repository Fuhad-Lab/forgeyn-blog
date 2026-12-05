'use client';

import SvgIcon from '@mui/material/SvgIcon';
import Box from '@mui/material/Box';
import { useColorMode } from './ColorModeProvider';

// The Forgeyn mark, verbatim from Forgeyn Studio (arcforge): the
// three-slice F, geometry carried over exactly. Brand law (the Studio
// mandate): the mark is DARK INK in light mode and FORGE BLUE in dark
// mode — everywhere it renders.
const GEO = {
  viewBox: 128,
  stem: '24,110 50,110 72.9,18 46.9,18',
  top: '73.5,40 101.5,40 121.5,20 78.4,20',
  mid: '64.5,76 90.5,76 110.5,56 69.5,56',
};

export const BRAND_INK = '#0A0A0A';
export const BRAND_BLUE = '#3B82F6';

export function ForgeMark({ size = 22 }: { size?: number }) {
  const { mode } = useColorMode();
  return (
    <SvgIcon
      viewBox={`0 0 ${GEO.viewBox} ${GEO.viewBox}`}
      sx={{ width: size, height: size, display: 'block' }}
      aria-hidden="true"
      focusable="false"
    >
      <g fill={mode === 'dark' ? BRAND_BLUE : BRAND_INK}>
        <polygon points={GEO.stem} />
        <polygon points={GEO.top} />
        <polygon points={GEO.mid} />
      </g>
    </SvgIcon>
  );
}

// The header brand lockup: mark + wordmark (Space Grotesk) + tag pill.
export function BrandLockup({
  tag,
  onHome,
  compact = false,
}: {
  tag?: string;
  onHome: (anchor?: string) => void;
  compact?: boolean;
}) {
  return (
    <Box
      component="a"
      href="/"
      onClick={(e) => {
        e.preventDefault();
        onHome();
      }}
      sx={{ display: 'flex', alignItems: 'center', gap: 1, textDecoration: 'none', color: 'text.primary', cursor: 'pointer' }}
    >
      <ForgeMark size={compact ? 20 : 22} />
      <Box component="span" sx={{ fontFamily: 'var(--font-brand)', fontWeight: 700, fontSize: 17, letterSpacing: '-0.01em' }}>
        Forgeyn
      </Box>
      {tag && (
        <Box
          component="span"
          sx={{
            ml: 0.5, px: 1.25, py: 0.25, fontSize: 12, fontWeight: 600, lineHeight: 1.6,
            color: 'text.secondary', bgcolor: 'rgba(25,28,32,0.05)',
            borderRadius: 999,
            '.dark &': { bgcolor: 'rgba(227,227,227,0.08)' },
          }}
        >
          {tag}
        </Box>
      )}
    </Box>
  );
}
