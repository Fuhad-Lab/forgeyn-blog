'use client';

import { useCallback, useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import { Header } from '@/components/blog/Header';
import { Home } from '@/components/blog/Home';
import { PostView } from '@/components/blog/PostView';
import { Footer } from '@/components/blog/Footer';
import { SearchOverlay } from '@/components/blog/SearchOverlay';
import { ThemeColorMeta } from '@/components/blog/ColorModeProvider';
import { getPost, posts } from '@/content/posts';

export default function BlogPage() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const openPost = useCallback((slug: string) => {
    setOpenSlug(slug);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const goHome = useCallback(() => {
    setOpenSlug(null);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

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

  const post = openSlug ? getPost(openSlug) : undefined;

  return (
    <CssBaseline>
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
        <Box sx={{ flex: 1 }}>
          {post ? (
            <PostView post={post} onOpenPost={openPost} onHome={goHome} />
          ) : (
            <Home onOpenPost={openPost} />
          )}
        </Box>
        <Footer posts={posts} onOpenPost={openPost} onHome={goHome} />
        <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} onOpenPost={openPost} />
        <ThemeColorMeta />
      </Box>
    </CssBaseline>
  );
}
