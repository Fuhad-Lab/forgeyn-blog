'use client';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import NavigateNextRounded from '@mui/icons-material/NavigateNextRounded';
import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded';
import Button from '@mui/material/Button';
import { posts, type Post, type Block } from '@/content/posts';
import { PostCard } from './PostCard';

interface Props {
  post: Post;
  onOpenPost: (slug: string) => void;
  onHome: () => void;
}

export function PostView({ post, onOpenPost, onHome }: Props) {
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  return (
    <Box component="main" id="content">
      <Box sx={{ maxWidth: 760, mx: 'auto', px: { xs: 2.5, md: 3 }, pt: { xs: 3, md: 5 }, pb: { xs: 5, md: 8 } }}>
        <Breadcrumbs
          separator={<NavigateNextRounded sx={{ fontSize: 16 }} />}
          aria-label="Breadcrumb"
          sx={{ mb: 3, '& .MuiBreadcrumbs-li a': { fontSize: 13 } }}
        >
          <Link
            href="#content"
            onClick={(e) => { e.preventDefault(); onHome(); }}
            underline="hover"
            color="text.secondary"
          >
            News from Forgeyn
          </Link>
          <Typography color="text.secondary" sx={{ fontSize: 13 }}>{post.category}</Typography>
        </Breadcrumbs>

        <Box
          component="img"
          src={post.image}
          alt={post.imageAlt}
          sx={{ width: '100%', aspectRatio: '1344 / 768', objectFit: 'cover', display: 'block', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}
        />
        <Typography variant="h1" sx={{ fontSize: { xs: 28, md: 38 }, mt: { xs: 3, md: 4 }, mb: 1.5 }}>
          {post.title}
        </Typography>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 4 }}>
          <Typography color="text.secondary" sx={{ fontSize: 14 }}>{post.author}</Typography>
          <Typography color="text.secondary" sx={{ fontSize: 14 }}>{post.date}</Typography>
        </Stack>

        <Stack spacing={2.5}>
          {post.body.map((block, i) => (
            <BlockView key={i} block={block} />
          ))}
        </Stack>

        <Divider sx={{ my: 5 }} />
        <Button
          startIcon={<ArrowBackRounded />}
          onClick={() => { onHome(); requestAnimationFrame(() => document.getElementById('latest')?.scrollIntoView()); }}
          sx={{ px: 0, fontWeight: 600 }}
        >
          Back to all articles
        </Button>
      </Box>

      <Box component="section" aria-labelledby="related-title" sx={{ pb: { xs: 6, md: 10 } }}>
        <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2.5, md: 3 } }}>
          <Typography variant="overline" id="related-title" sx={{ color: 'text.secondary', display: 'block', mb: 3 }}>
            More from Forgeyn
          </Typography>
          <Grid container spacing={3}>
            {related.map((p) => (
              <Grid key={p.slug} size={{ xs: 12, sm: 6, md: 4 }}>
                <PostCard post={p} onOpen={onOpenPost} />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}

function BlockView({ block }: { block: Block }) {
  if (block.kind === 'p') {
    return (
      <Typography sx={{ fontSize: { xs: 16, md: 17 }, lineHeight: 1.75 }}>
        {block.text}
      </Typography>
    );
  }
  if (block.kind === 'h3') {
    return <Typography variant="h3" sx={{ fontSize: 24, mt: 2 }}>{block.text}</Typography>;
  }
  // the terminal block — ink #191C20 on light, the recessed step on dark
  return (
    <Box
      sx={{
        bgcolor: (t) => (t.palette.mode === 'dark' ? '#232426' : '#191C20'),
        color: '#E3E3E3',
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'rgba(255,255,255,0.08)',
        px: 3, py: 2.5,
        fontFamily: 'var(--font-mono), "JetBrains Mono", monospace',
        fontSize: 13.5,
        lineHeight: 1.9,
        whiteSpace: 'pre',
        overflowX: 'auto',
      }}
    >
      {block.lines.join('\n')}
    </Box>
  );
}
