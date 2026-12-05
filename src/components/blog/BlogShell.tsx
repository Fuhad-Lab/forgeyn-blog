'use client';

import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import { Header } from './Header';
import { Footer } from './Footer';
import { SearchOverlay } from './SearchOverlay';
import { ThemeColorMeta } from './ColorModeProvider';
import { posts } from '@/content/posts';

// Navigation over real URLs: every article lives at its own path
// (/fsp, /studio, …), so sharing, reloading and the browser's back
// button all behave the way the web promises.
export function useBlogNav() {
  const router = useRouter();

  const openPost = useCallback(
    (slug: string) => {
      router.push('/' + slug);
    },
    [router],
  );

  const goHome = useCallback(
    (anchor?: string) => {
      router.push(anchor ? `/#${anchor}` : '/');
    },
    [router],
  );

  return { openPost, goHome };
}

interface BlogShellProps {
  children: ReactNode;
}

export function BlogShell({ children }: BlogShellProps) {
  const { openPost, goHome } = useBlogNav();
  const [searchOpen, setSearchOpen] = useState(false);

  // Escape closes the search overlay (MUI Modal handles it too; kept for
  // the keyboard shortcut when focus sits outside the dialog).
  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [searchOpen]);

  // Hash targets (#latest, #whats-new, #newsletter) resolve after the
  // home route mounts — scroll once the element exists, then keep the
  // hash out of the URL so future in-page scrolls stay clean.
  useEffect(() => {
    if (typeof window === 'undefined' || !window.location.hash) return;
    const id = window.location.hash.slice(1);
    if (!id) return;
    let raf = 0;
    let tries = 0;
    const scroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        window.history.replaceState(null, '', window.location.pathname);
      } else if (tries++ < 60) {
        raf = requestAnimationFrame(scroll);
      }
    };
    raf = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <Box
      sx={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.default',
        color: 'text.primary',
      }}
    >
      <Header onOpenPost={openPost} onHome={goHome} onOpenSearch={() => setSearchOpen(true)} />
      <Box sx={{ flex: 1 }}>{children}</Box>
      <Footer posts={posts} onOpenPost={openPost} onHome={goHome} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} onOpenPost={openPost} />
      <ThemeColorMeta />
    </Box>
  );
}
