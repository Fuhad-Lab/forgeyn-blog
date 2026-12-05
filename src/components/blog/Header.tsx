'use client';

import { useRef, useState, type ReactNode } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Popper from '@mui/material/Popper';
import Paper from '@mui/material/Paper';
import Grow from '@mui/material/Grow';
import Drawer from '@mui/material/Drawer';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import SearchIcon from '@mui/icons-material/SearchRounded';
import DarkModeIcon from '@mui/icons-material/DarkModeRounded';
import LightModeIcon from '@mui/icons-material/LightModeRounded';
import MenuIcon from '@mui/icons-material/MenuRounded';
import CloseIcon from '@mui/icons-material/CloseRounded';
import ExpandMoreRounded from '@mui/icons-material/ExpandMoreRounded';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import LanguageRoundedIcon from '@mui/icons-material/LanguageRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import { BrandLockup } from './ForgeMark';
import { useColorMode } from './ColorModeProvider';
import type { Post } from '@/content/posts';

export interface NavTarget {
  label: string;
  slug?: string; // internal post
  anchor?: string; // in-page anchor
  external?: string;
}

interface MegaGroup {
  title: string;
  links: NavTarget[];
}

interface MegaPanel {
  id: string;
  label: string;
  seeAll: string; // anchor
  groups: MegaGroup[];
  foot: { label: string; href: string; text: string }[];
}

const panels: MegaPanel[] = [
  {
    id: 'platform',
    label: 'Platform & tools',
    seeAll: 'latest',
    groups: [
      { title: 'Build & run', links: [{ label: 'Forgeyn Studio', slug: 'studio' }, { label: 'Task orchestrator', slug: 'orchestrator' }] },
      { title: 'Security & runtime', links: [{ label: 'FSP', slug: 'fsp' }, { label: 'Engine', external: 'https://forgeyn.com' }] },
    ],
    foot: [
      { label: 'The Forgeyn platform', href: 'https://forgeyn.com', text: 'The Forgeyn platform' },
      { label: 'Latest from the blog', href: '#latest', text: 'Latest from the blog' },
    ],
  },
  {
    id: 'products',
    label: 'Products',
    seeAll: 'latest',
    groups: [
      { title: 'Workspace', links: [{ label: 'Studio', slug: 'studio' }, { label: 'Previews', external: 'https://forgeyn.com' }] },
      { title: 'Usage & billing', links: [{ label: 'Billing', slug: 'metering' }, { label: 'Rate card v3', slug: 'metering' }] },
    ],
    foot: [
      { label: 'See the platform', href: 'https://forgeyn.com', text: 'See the platform' },
      { label: 'Forgeyn Studio is live', href: '#latest', text: 'Forgeyn Studio is live' },
    ],
  },
  {
    id: 'company',
    label: 'Company news',
    seeAll: 'whats-new',
    groups: [
      { title: 'Newsroom', links: [{ label: 'Announcements', anchor: 'latest' }, { label: "What's new", anchor: 'whats-new' }] },
      { title: 'Engineering', links: [{ label: 'How we meter agent work', slug: 'metering' }, { label: 'Why we built our own orchestrator', slug: 'orchestrator' }] },
      { title: 'Company', links: [{ label: 'About Forgeyn', external: 'https://forgeyn.com' }] },
    ],
    foot: [
      { label: 'About Forgeyn', href: 'https://forgeyn.com', text: 'About Forgeyn' },
      { label: 'Read the FSP announcement', href: '#latest', text: 'Read the FSP announcement' },
    ],
  },
];

interface HeaderProps {
  onOpenPost: (slug: string) => void;
  onHome: (anchor?: string) => void;
  onOpenSearch: () => void;
}

export function Header({ onOpenPost, onHome, onOpenSearch }: HeaderProps) {
  const { mode, toggle } = useColorMode();
  const [openPanel, setOpenPanel] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [regionOpen, setRegionOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [regionAnchor, setRegionAnchor] = useState<HTMLDivElement | null>(null);

  const openWithIntent = (id: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenPanel(id);
  };
  const closeWithIntent = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenPanel(null), 140);
  };

  const go = (t: NavTarget) => {
    setOpenPanel(null);
    setMobileOpen(false);
    if (t.slug) onOpenPost(t.slug);
    else if (t.anchor) panelAnchor(t.anchor);
    else if (t.external) window.open(t.external, '_blank', 'noopener');
  };

  // An anchor resolves in-page on the home route; from an article page
  // it navigates home and lands on the section.
  const panelAnchor = (a: string) => {
    setOpenPanel(null);
    const el = document.getElementById(a);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else onHome(a);
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        component="header"
        sx={{
          top: 0,
          bgcolor: (t) => (t.palette.mode === 'dark' ? 'rgba(22,21,20,0.85)' : 'rgba(255,255,255,0.85)'),
          backdropFilter: 'blur(8px)',
          borderBottom: '1px solid',
          borderColor: 'divider',
          color: 'text.primary',
          zIndex: (t) => t.zIndex.appBar,
        }}
      >
        <Toolbar sx={{ minHeight: { xs: 56, md: 64 }, gap: 1 }}>
          <IconButton
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
            sx={{ display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>

          <BrandLockup tag="News" onHome={onHome} />

          {/* desktop nav */}
          <Stack
            component="nav"
            aria-label="Primary"
            direction="row"
            spacing={0.5}
            sx={{ display: { xs: 'none', md: 'flex' }, ml: 2, flex: 1 }}
            onMouseLeave={closeWithIntent}
          >
            {panels.map((p) => (
              <Box key={p.id}>
                <Button
                  aria-expanded={openPanel === p.id}
                  aria-haspopup="true"
                  onClick={() => (openPanel === p.id ? setOpenPanel(null) : openWithIntent(p.id))}
                  onMouseEnter={() => openWithIntent(p.id)}
                  endIcon={<ExpandMoreRounded sx={{ transition: 'transform 200ms', transform: openPanel === p.id ? 'rotate(180deg)' : 'none', fontSize: 18 }} />}
                  sx={{ color: 'text.primary', px: 1.5, fontSize: 14 }}
                >
                  {p.label}
                </Button>
                <Popper open={openPanel === p.id} anchorEl={null} placement="bottom-start" transition disablePortal sx={{ zIndex: (t) => t.zIndex.appBar + 1, width: '100%', position: 'fixed', left: 0, top: { md: 64 } }}>
                  {({ TransitionProps }) => (
                    <Grow {...TransitionProps} timeout={160}>
                      <Paper
                        elevation={3}
                        onMouseEnter={() => openWithIntent(p.id)}
                        onMouseLeave={closeWithIntent}
                        sx={{ mt: 0, borderRadius: 0, borderTop: '1px solid', borderBottom: '1px solid', borderColor: 'divider', boxShadow: 'none' }}
                      >
                        <Box sx={{ maxWidth: 1200, mx: 'auto', px: 3, py: 4, display: 'flex', gap: 8 }}>
                          <Box sx={{ flex: 1 }}>
                            <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                              <Typography variant="overline" color="text.secondary">{p.label}</Typography>
                              <Button size="small" onClick={() => panelAnchor(p.seeAll)} endIcon={<ArrowForwardRounded sx={{ fontSize: 16 }} />} sx={{ fontSize: 13 }}>
                                See all
                              </Button>
                            </Stack>
                            <Stack direction="row" spacing={6}>
                              {p.groups.map((g) => (
                                <Box key={g.title} sx={{ minWidth: 170 }}>
                                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: 'block', mb: 1 }}>
                                    {g.title}
                                  </Typography>
                                  <Stack spacing={0.5}>
                                    {g.links.map((l) => (
                                      <Button key={l.label} onClick={() => go(l)} sx={{ justifyContent: 'flex-start', px: 0, color: 'text.primary', fontSize: 14, fontWeight: 500 }}>
                                        {l.label}
                                      </Button>
                                    ))}
                                  </Stack>
                                </Box>
                              ))}
                            </Stack>
                          </Box>
                          <Divider orientation="vertical" flexItem />
                          <Box sx={{ minWidth: 230 }}>
                            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: 'block', mb: 1 }}>
                              Learn more
                            </Typography>
                            <Stack spacing={1}>
                              {p.foot.map((f) => (
                                <Button
                                  key={f.text}
                                  onClick={() => {
                                    if (f.href.startsWith('#')) panelAnchor(f.href.slice(1));
                                    else window.open(f.href, '_blank', 'noopener');
                                  }}
                                  endIcon={<ArrowForwardRounded sx={{ fontSize: 16 }} />}
                                  sx={{ justifyContent: 'flex-start', px: 0, fontSize: 14 }}
                                >
                                  {f.text}
                                </Button>
                              ))}
                            </Stack>
                          </Box>
                        </Box>
                      </Paper>
                    </Grow>
                  )}
                </Popper>
              </Box>
            ))}
            <Button onClick={() => panelAnchor('whats-new')} sx={{ color: 'text.primary', px: 1.5, fontSize: 14 }}>Feed</Button>
            <Button onClick={() => panelAnchor('newsletter')} sx={{ color: 'text.primary', px: 1.5, fontSize: 14 }}>Newsletter</Button>          </Stack>

          <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center', ml: 'auto' }}>
            <Tooltip title="Search">
              <IconButton aria-label="Search" onClick={onOpenSearch}>
                <SearchIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
              <IconButton aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} onClick={toggle}>
                {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
              </IconButton>
            </Tooltip>
            <Box
              ref={setRegionAnchor}
              sx={{ display: { xs: 'none', lg: 'block' } }}
              onMouseEnter={() => setRegionOpen(true)}
              onMouseLeave={() => setRegionOpen(false)}
            >
              <Button
                aria-expanded={regionOpen}
                startIcon={<LanguageRoundedIcon />}
                sx={{ color: 'text.primary', fontSize: 13, px: 1.5 }}
              >
                Global (English)
              </Button>
              <Popper open={regionOpen && Boolean(regionAnchor)} anchorEl={regionAnchor} placement="bottom-end" transition disablePortal sx={{ zIndex: (t) => t.zIndex.appBar + 1 }}>
                {({ TransitionProps }) => (
                  <Grow {...TransitionProps} timeout={160}>
                    <Paper elevation={3} sx={{ mt: 1, p: 2, minWidth: 260, borderRadius: 2 }}>
                      <Stack direction="row" spacing={1} sx={{ alignItems: 'center', fontWeight: 600, fontSize: 14 }}>
                        Global (English) <CheckRoundedIcon sx={{ fontSize: 16, color: 'primary.main' }} />
                      </Stack>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                        The Forgeyn blog is published in English, worldwide.
                      </Typography>
                      <Button
                        fullWidth
                        onClick={() => window.open('https://forgeyn.com', '_blank', 'noopener')}
                        endIcon={<ArrowForwardRounded sx={{ fontSize: 16 }} />}
                        sx={{ mt: 1, justifyContent: 'space-between', fontSize: 14 }}
                      >
                        Visit forgeyn.com
                      </Button>
                    </Paper>
                  </Grow>
                )}
              </Popper>
            </Box>
            {/* inverted ink CTA — MarketingShell */}
            <Button
              variant="contained"
              onClick={() => window.open('https://forgeyn.com', '_blank', 'noopener')}
              sx={{
                display: { xs: 'none', sm: 'inline-flex' },
                bgcolor: 'text.primary',
                color: 'background.paper',
                px: 2.5,
                '&:hover': { bgcolor: 'primary.main', color: 'primary.contrastText' },
              }}
            >
              Start building
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      {/* mobile drawer */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        slotProps={{ paper: { sx: { width: 320, bgcolor: 'background.paper' } } }}
      >
        <Stack sx={{ height: '100%', p: 2 }}>
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
            <BrandLockup onHome={() => { setMobileOpen(false); onHome(); }} compact />
            <IconButton aria-label="Close menu" onClick={() => setMobileOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Stack>
          <Box sx={{ overflowY: 'auto', flex: 1 }}>
            {panels.map((p) => (
              <MobileAccordion key={p.id} label={p.label} defaultOpen={false}>
                {p.groups.flatMap((g) => g.links).map((l) => (
                  <Button key={l.label} fullWidth sx={{ justifyContent: 'flex-start', fontSize: 15, color: 'text.primary' }} onClick={() => go(l)}>
                    {l.label}
                  </Button>
                ))}
              </MobileAccordion>
            ))}
            <Button fullWidth sx={{ justifyContent: 'flex-start', fontSize: 15, color: 'text.primary' }} onClick={() => { setMobileOpen(false); panelAnchor('whats-new'); }}>
              Feed
            </Button>
            <Button fullWidth sx={{ justifyContent: 'flex-start', fontSize: 15, color: 'text.primary' }} onClick={() => { setMobileOpen(false); panelAnchor('newsletter'); }}>
              Newsletter
            </Button>
          </Box>
          <Divider sx={{ my: 1 }} />
          <Button
            variant="contained"
            fullWidth
            size="large"
            onClick={() => window.open('https://forgeyn.com', '_blank', 'noopener')}
            sx={{ bgcolor: 'text.primary', color: 'background.paper', '&:hover': { bgcolor: 'primary.main', color: 'primary.contrastText' } }}
          >
            Start building
          </Button>
        </Stack>
      </Drawer>
    </>
  );
}

function MobileAccordion({ label, children, defaultOpen }: { label: string; children: ReactNode; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <Box>
      <Button
        fullWidth
        onClick={() => setOpen(!open)}
        endIcon={<ExpandMoreRounded sx={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 200ms' }} />}
        sx={{ justifyContent: 'space-between', fontSize: 15 }}
      >
        {label}
      </Button>
      <Collapse in={open} timeout="auto" unmountOnExit>
        <Box sx={{ pl: 2, pb: 1 }}>{children}</Box>
      </Collapse>
    </Box>
  );
}

export type { Post };
