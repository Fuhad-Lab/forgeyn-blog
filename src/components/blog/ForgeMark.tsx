'use client';

import SvgIcon from '@mui/material/SvgIcon';
import Box from '@mui/material/Box';

// The Forgeyn mark: three ink strokes with a blue echo offset — the
// polygon geometry is the brand's own (carried over verbatim).
export function ForgeMark({ size = 22, echo = true }: { size?: number; echo?: boolean }) {
  return (
    <SvgIcon
      viewBox="0 0 128 128"
      sx={{ width: size, height: size, display: 'block' }}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="currentColor">
        <polygon points="24,110 50,110 72.9,18 46.9,18" />
        <polygon points="73.5,40 101.5,40 121.5,20 78.4,20" />
        <polygon points="64.5,76 90.5,76 110.5,56 69.5,56" />
      </g>
      {echo && (
        <g fill="#3B82F6" opacity={0.92}>
          <polygon points="24,110 50,110 72.9,18 46.9,18" transform="translate(4,-2)" />
          <polygon points="73.5,40 101.5,40 121.5,20 78.4,20" transform="translate(-6,4)" />
          <polygon points="64.5,76 90.5,76 110.5,56 69.5,56" transform="translate(-4,6)" />
        </g>
      )}
    </SvgIcon>
  );
}

// The header brand lockup: mark + wordmark (Space Grotesk) + tag pill.
export function BrandLockup({ tag, onHome, compact = false }: { tag?: string; onHome: () => void; compact?: boolean }) {
  return (
    <Box
      component="a"
      href="#content"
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
