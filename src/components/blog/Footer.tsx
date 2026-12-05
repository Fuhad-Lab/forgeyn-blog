'use client';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import { ForgeMark } from './ForgeMark';
import type { Post } from '@/content/posts';

interface Props {
  posts: Post[];
  onOpenPost: (slug: string) => void;
  onHome: () => void;
}

const social = {
  github: 'M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.48l-.01-1.73c-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.63-1.37-2.22-.25-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.04-2.75-.11-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.81-4.57 5.06.36.31.68.93.68 1.88l-.01 2.79c0 .27.18.58.69.48A10.05 10.05 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z',
  x: 'M17.75 3h3.07l-6.71 7.67L22 21h-6.17l-4.83-6.31L5.47 21H2.4l7.17-8.2L2 3h6.33l4.36 5.77L17.75 3Zm-1.08 16.15h1.7L7.5 4.77H5.68l10.99 14.38Z',
  linkedin: 'M7.2 8.8H3.9V21h3.3V8.8ZM5.55 3.5a1.95 1.95 0 1 0 0 3.9 1.95 1.95 0 0 0 0-3.9ZM21 13.9c0-3.4-1.82-5-4.23-5-1.95 0-2.83 1.07-3.32 1.83V8.8H10.2V21h3.3v-6.53c0-1.63.31-3.2 2.33-3.2 1.99 0 2.02 1.86 2.02 3.3V21H21v-7.1Z',
};

export function Footer({ posts, onOpenPost, onHome }: Props) {
  const bySlug = (slug: string) => posts.find((p) => p.slug === slug);
  const open = (slug: string) => () => onOpenPost(slug);

  return (
    <Box
      component="footer"
      sx={{
        mt: 'auto',
        borderTop: '1px solid',
        borderColor: 'divider',
        py: { xs: 5, md: 7 },
      }}
    >
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2.5, md: 3 } }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={{ xs: 4, md: 10 }}>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center', height: 'fit-content' }}>
            <ForgeMark size={22} />
            <Typography component="span" sx={{ fontFamily: 'var(--font-brand)', fontWeight: 700, fontSize: 17 }}>
              Forgeyn
            </Typography>
          </Stack>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 4, sm: 8 }} sx={{ flex: 1 }}>
            <Stack spacing={1}>
              <Typography variant="overline" color="text.secondary">More from Forgeyn</Typography>
              {bySlug('studio') && <FooterLink label="Forgeyn Studio" onClick={open('studio')} />}
              {bySlug('fsp') && <FooterLink label="FSP" onClick={open('fsp')} />}
              <FooterLink label="Engine" href="https://forgeyn.com" />
              {bySlug('orchestrator') && <FooterLink label="Task orchestrator" onClick={open('orchestrator')} />}
            </Stack>

            <Stack spacing={1}>
              <Typography variant="overline" color="text.secondary">Follow us</Typography>
              <Stack direction="row" spacing={0.5}>
                <IconButton aria-label="Forgeyn on GitHub" href="https://github.com/Fuhad-Lab" target="_blank" rel="noopener" size="small">
                  <Box component="svg" viewBox="0 0 24 24" sx={{ width: 20, height: 20 }} aria-hidden="true"><path d={social.github} fill="currentColor" /></Box>
                </IconButton>
                <IconButton aria-label="Forgeyn on X" size="small">
                  <Box component="svg" viewBox="0 0 24 24" sx={{ width: 20, height: 20 }} aria-hidden="true"><path d={social.x} fill="currentColor" /></Box>
                </IconButton>
                <IconButton aria-label="Forgeyn on LinkedIn" size="small">
                  <Box component="svg" viewBox="0 0 24 24" sx={{ width: 20, height: 20 }} aria-hidden="true"><path d={social.linkedin} fill="currentColor" /></Box>
                </IconButton>
              </Stack>
            </Stack>

            <Stack spacing={1}>
              <Typography variant="overline" color="text.secondary">Company</Typography>
              <FooterLink label="About" href="https://forgeyn.com" />
              <FooterLink label="Announcements" onClick={() => onHome()} />
              {bySlug('metering') && <FooterLink label="Engineering" onClick={open('metering')} />}
            </Stack>
          </Stack>
        </Stack>

        <Divider sx={{ my: 3 }} />

        <Stack direction={{ xs: 'column-reverse', sm: 'row' }} spacing={1.5} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="body2" color="text.secondary">© 2026 Forgeyn</Typography>
          <Stack direction="row" spacing={3}>
            <FooterLink label="Privacy" href="https://forgeyn.com" />
            <FooterLink label="Terms" href="https://forgeyn.com" />
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}

function FooterLink({ label, onClick, href }: { label: string; onClick?: () => void; href?: string }) {
  if (href) {
    return (
      <Typography
        component="a"
        href={href}
        target="_blank"
        rel="noopener"
        sx={{ fontSize: 14, color: 'text.primary', textDecoration: 'none', width: 'fit-content', '&:hover': { color: 'primary.main' } }}
      >
        {label}
      </Typography>
    );
  }
  return (
    <Typography
      component="a"
      href="#content"
      onClick={(e) => { e.preventDefault(); onClick?.(); }}
      sx={{ fontSize: 14, color: 'text.primary', cursor: 'pointer', textDecoration: 'none', width: 'fit-content', '&:hover': { color: 'primary.main' } }}
    >
      {label}
    </Typography>
  );
}
