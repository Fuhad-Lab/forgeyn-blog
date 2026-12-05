'use client';

import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardActionArea from '@mui/material/CardActionArea';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import type { Post } from '@/content/posts';

interface Props {
  post: Post;
  large?: boolean;
  onOpen: (slug: string) => void;
}

export function PostCard({ post, large = false, onOpen }: Props) {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        '&:hover': { boxShadow: (t) => t.shadows[2], borderColor: 'text.disabled' },
        '&:hover .card-arrow': { transform: 'translateX(3px)', color: 'primary.main' },
      }}
    >
      <CardActionArea onClick={() => onOpen(post.slug)} sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
        <CardMedia
          component="img"
          image={post.image}
          alt={post.imageAlt}
          sx={{
            aspectRatio: large ? '1344 / 768' : '1152 / 864',
            width: '100%',
            objectFit: 'cover',
            borderBottom: '1px solid',
            borderColor: 'divider',
          }}
        />
        <Stack sx={{ p: { xs: 2.5, md: 3 }, gap: 1, flex: 1 }}>
          <Typography variant="overline" color="primary" sx={{ fontSize: 11 }}>
            {post.category}
          </Typography>
          <Typography
            variant={large ? 'h4' : 'h5'}
            component="h3"
            sx={{ fontWeight: 600, fontSize: large ? { xs: 22, md: 26 } : { xs: 17, md: 18 }, lineHeight: 1.3 }}
          >
            {post.title}
          </Typography>
          <Typography color="text.secondary" sx={{ fontSize: 14, flex: 1 }}>
            {post.snippet}
          </Typography>
          <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center', color: 'text.primary', fontWeight: 600, fontSize: 14, mt: 'auto', pt: 1 }}>
            Read more
            <ArrowForwardRounded className="card-arrow" sx={{ fontSize: 16, transition: 'transform 180ms ease, color 180ms ease' }} />
          </Stack>
        </Stack>
      </CardActionArea>
    </Card>
  );
}
