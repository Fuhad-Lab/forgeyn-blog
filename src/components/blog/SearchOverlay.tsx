'use client';

import { useMemo, useState } from 'react';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import SearchRounded from '@mui/icons-material/SearchRounded';
import CloseRounded from '@mui/icons-material/CloseRounded';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import { posts } from '@/content/posts';

interface Props {
  open: boolean;
  onClose: () => void;
  onOpenPost: (slug: string) => void;
}

export function SearchOverlay({ open, onClose, onOpenPost }: Props) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const handleClose = () => {
    setQuery('');
    setActiveIndex(0);
    onClose();
  };

  const openPost = (slug: string) => {
    setQuery('');
    setActiveIndex(0);
    onOpenPost(slug);
    onClose();
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.snippet.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.body.some((b) => b.kind === 'p' && b.text.toLowerCase().includes(q)),
    );
  }, [query]);

  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-label="Search the Forgeyn blog"
      slotProps={{ backdrop: { style: { backgroundColor: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(2px)' } } }}
    >
      <Box
        sx={{
          position: 'absolute', top: '12%', left: '50%', transform: 'translateX(-50%)',
          width: { xs: '92vw', sm: 640 }, maxHeight: '70vh', display: 'flex', flexDirection: 'column',
          bgcolor: 'background.paper', borderRadius: 2, border: '1px solid', borderColor: 'divider',
          boxShadow: (t) => t.shadows[3], overflow: 'hidden', outline: 'none',
        }}
      >
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center', px: 2, py: 1.5, borderBottom: '1px solid', borderColor: 'divider' }}>
          <SearchRounded sx={{ color: 'text.secondary' }} />
          <InputBase
            autoFocus
            inputProps={{ 'aria-label': 'Search articles' }}
            placeholder="Search the Forgeyn blog"
            value={query}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIndex((i) => Math.min(i + 1, results.length - 1)); }
              if (e.key === 'ArrowUp') { e.preventDefault(); setActiveIndex((i) => Math.max(i - 1, 0)); }
              if (e.key === 'Enter' && results[activeIndex]) { openPost(results[activeIndex].slug); }
              if (e.key === 'Escape') { handleClose(); }
            }}
            onChange={(e) => { setQuery(e.target.value); setActiveIndex(0); }}
            sx={{ flex: 1, fontSize: 16 }}
          />
          <IconButton aria-label="Close search" onClick={handleClose} size="small">
            <CloseRounded fontSize="small" />
          </IconButton>
        </Stack>
        <Box sx={{ overflowY: 'auto', flex: 1 }} role="listbox" aria-label="Search results">
          {results.length === 0 && (
            <Typography color="text.secondary" sx={{ px: 3, py: 4, fontSize: 14 }}>
              No articles match “{query}”.
            </Typography>
          )}
          {results.map((p, i) => (
            <Stack
              key={p.slug}
              component="button"
              role="option"
              aria-selected={i === activeIndex}
              onClick={() => { openPost(p.slug); }}
              onMouseEnter={() => setActiveIndex(i)}
              sx={{
                width: '100%', textAlign: 'left', px: 3, py: 2, gap: 0.5, cursor: 'pointer',
                bgcolor: i === activeIndex ? 'action.hover' : 'transparent',
                border: 'none', borderBottom: '1px solid', borderColor: 'divider',
                fontFamily: 'inherit', color: 'text.primary',
              }}
            >
              <Typography variant="overline" color="primary" sx={{ fontSize: 11 }}>{p.category}</Typography>
              <Typography sx={{ fontWeight: 600, fontSize: 15 }}>{p.title}</Typography>
              <Stack direction="row" spacing={0.5} color="text.secondary" sx={{ alignItems: 'center' }}>
                <Typography variant="caption" noWrap sx={{ maxWidth: 480 }}>{p.snippet}</Typography>
                <ArrowForwardRounded sx={{ fontSize: 14 }} />
              </Stack>
            </Stack>
          ))}
        </Box>
      </Box>
    </Modal>
  );
}
