'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Collapse from '@mui/material/Collapse';
import Button from '@mui/material/Button';

import Grid from '@mui/material/Grid';
import ExpandMoreRounded from '@mui/icons-material/ExpandMoreRounded';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import { posts, type Post } from '@/content/posts';
import { PostCard } from './PostCard';
import { NewsletterBand } from './Newsletter';

interface NewsflashItem {
  date: string;
  title: string;
  snippet: string;
  extra: string;
  linkLabel: string;
  slug: string;
}

const newsflash: NewsflashItem[] = [
  { date: 'Dec. 4, 2026', title: 'FSP 1.0 is out', snippet: 'One command runs a full security assessment of any repository, with evidence stored locally and reports in SARIF.', extra: 'FSP reads through an entire repository and tells you where the real problems are. Every assessment is stored locally with its evidence, so you can go back later and compare runs.', linkLabel: 'Read the announcement', slug: 'fsp' },
  { date: 'Dec. 3, 2026', title: 'Engine 3.48 ships the three-class token law', snippet: 'Ordinary, cached and output tokens are now split everywhere, from the provider wire to the invoice.', extra: 'Ordinary input, cached input and output each get their own line. Sandbox time is metered by the second on vCPU and memory actually used, sampled from inside the machine.', linkLabel: 'Read the engineering note', slug: 'metering' },
  { date: 'Nov. 21, 2026', title: 'Forgeyn Studio is live on the domain', snippet: 'The agent workspace is out of invite-only. Describe it, watch the sandboxes work, get a deployed app.', extra: 'You describe what you want built, the platform spins up isolated sandboxes, and agents do the work inside them while you watch. There is a free tier if you want to kick the tires.', linkLabel: 'Read the announcement', slug: 'studio' },
  { date: 'Nov. 12, 2026', title: "The orchestrator's config contract is published", snippet: 'The JSON schema for project roots is public, versioned, and enforced at boot with precise errors.', extra: 'It tracks every task, note and decision in a work tree, survives restarts, and exposes the whole state over both MCP and a clean REST API with an OpenAPI spec.', linkLabel: 'Read the engineering note', slug: 'orchestrator' },
  { date: 'Nov. 5, 2026', title: 'Rate card v3', snippet: 'Four billable categories off one shared balance, with three independent allowances.', extra: 'The number on the invoice now matches what actually got used. Cached input stops being billed at full price, and limits answer honestly when you hit them.', linkLabel: 'Read the engineering note', slug: 'metering' },
];

export function Home({ onOpenPost }: { onOpenPost: (slug: string) => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [fsp, studio, metering, orchestrator] = posts;
  const cards: { post: Post; large?: boolean; span?: number }[] = [
    { post: fsp, large: true, span: 6 },
    { post: studio, span: 3 },
    { post: metering, span: 3 },
    { post: orchestrator, span: 3 },
  ];

  return (
    <Box component="main" id="content">
      <Box component="section" id="latest" aria-labelledby="latest-title" sx={{ py: { xs: 5, md: 8 } }}>
        <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2.5, md: 3 } }}>
          <Typography variant="overline" id="latest-title" sx={{ color: 'text.secondary', display: 'block', mb: 3 }}>
            More updates
          </Typography>
          <Grid container spacing={3}>
            {cards.map((c) => (
              <Grid key={c.post.slug} size={{ xs: 12, md: c.span ?? 6 }}>
                <PostCard post={c.post} large={c.large} onOpen={onOpenPost} />
              </Grid>
            ))}
            <Grid size={{ xs: 12, md: 3 }}>
              <ExternalCard
                image="/images/newsletter-bg.png"
                title="See the platform"
                snippet="Build with agents on Forgeyn — sandboxes, metering and tooling in one place."
                cta="Visit forgeyn.com"
              />
            </Grid>
          </Grid>
        </Box>
      </Box>

      <NewsletterBand />

      <Box component="section" id="whats-new" aria-labelledby="whats-new-title" sx={{ py: { xs: 5, md: 8 } }}>
        <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2.5, md: 3 } }}>
          <Typography variant="overline" id="whats-new-title" sx={{ color: 'text.secondary', display: 'block', mb: 2 }}>
            What’s new
          </Typography>
          <Stack>
            {newsflash.map((n, i) => (
              <Stack
                key={n.title}
                direction={{ xs: 'column', md: 'row' }}
                spacing={{ xs: 1, md: 5 }}
                sx={{ py: 3, borderTop: i === 0 ? 'none' : '1px solid', borderColor: 'divider' }}
              >
                <Typography variant="body2" sx={{ minWidth: { md: 120 }, pt: 0.5, color: 'text.secondary', fontWeight: 500 }}>
                  {n.date}
                </Typography>
                <Box sx={{ flex: 1 }}>
                  <Typography
                    component="a"
                    variant="h6"
                    sx={{ fontWeight: 600, cursor: 'pointer', fontSize: 18, '&:hover': { color: 'primary.main' } }}
                    onClick={() => onOpenPost(n.slug)}
                  >
                    {n.title}
                  </Typography>
                  <Typography color="text.secondary" sx={{ mt: 0.75, fontSize: 15 }}>{n.snippet}</Typography>
                  <Collapse in={expanded === n.title} timeout="auto" unmountOnExit>
                    <Box sx={{ mt: 1.5, bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: 2, p: 2.5 }}>
                      <Typography sx={{ fontSize: 15 }}>{n.extra}</Typography>
                      <Button
                        size="small"
                        endIcon={<ArrowForwardRounded sx={{ fontSize: 16 }} />}
                        onClick={() => onOpenPost(n.slug)}
                        sx={{ mt: 1, px: 0 }}
                      >
                        {n.linkLabel}
                      </Button>
                    </Box>
                  </Collapse>
                  <Button
                    size="small"
                    onClick={() => setExpanded(expanded === n.title ? null : n.title)}
                    endIcon={
                      <ExpandMoreRounded
                        sx={{ transform: expanded === n.title ? 'rotate(180deg)' : 'none', transition: 'transform 200ms', fontSize: 18 }}
                      />
                    }
                    sx={{ mt: 0.5, px: 0, color: 'text.secondary' }}
                  >
                    {expanded === n.title ? 'Show less' : 'Read more'}
                  </Button>
                </Box>
              </Stack>
            ))}
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}

function ExternalCard({ image, title, snippet, cta }: { image: string; title: string; snippet: string; cta: string }) {
  return (
    <Box
      component="a"
      href="https://forgeyn.com"
      target="_blank"
      rel="noopener"
      sx={{
        display: 'block', height: '100%', textDecoration: 'none', color: 'text.primary',
        borderRadius: 2, border: '1px solid', borderColor: 'divider', overflow: 'hidden',
        transition: 'box-shadow 180ms ease, border-color 180ms ease',
        '&:hover': { boxShadow: (t) => t.shadows[2], borderColor: 'text.disabled' },
      }}
    >
      <Box component="img" src={image} alt="" sx={{ width: '100%', aspectRatio: '1344 / 768', objectFit: 'cover', display: 'block', borderBottom: '1px solid', borderColor: 'divider' }} />
      <Stack sx={{ p: { xs: 2.5, md: 3 }, gap: 1 }}>
        <Typography variant="overline" color="primary" sx={{ fontSize: 11 }}>Products</Typography>
        <Typography variant="h5" component="h3" sx={{ fontWeight: 600, fontSize: { xs: 17, md: 18 }, lineHeight: 1.3 }}>{title}</Typography>
        <Typography color="text.secondary" sx={{ fontSize: 14 }}>{snippet}</Typography>
        <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center', fontWeight: 600, fontSize: 14, pt: 1 }}>
          {cta}
          <ArrowForwardRounded sx={{ fontSize: 16 }} />
        </Stack>
      </Stack>
    </Box>
  );
}
