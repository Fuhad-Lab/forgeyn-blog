'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';

// The blue-wash newsletter band — THE THREE-COLOR LAW's one sanctioned
// tinted surface: primary-container wash on light, the deep-blue step on
// dark.
export function NewsletterBand() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setDone(true);
  };

  return (
    <Box component="section" id="newsletter" aria-labelledby="newsletter-title" sx={{ py: { xs: 8, md: 12 } }}>
      <Box
        sx={{
          maxWidth: 1200, mx: 'auto', px: { xs: 2.5, md: 3 },
        }}
      >
        <Box
          sx={{
            borderRadius: 3,
            px: { xs: 3, md: 8 },
            py: { xs: 5, md: 7 },
            bgcolor: (t) => (t.palette.mode === 'dark' ? '#22303F' : '#D3E3FD'),
            color: (t) => (t.palette.mode === 'dark' ? '#E3E3E3' : '#041E49'),
          }}
        >
          {done ? (
            <Stack spacing={1} sx={{ alignItems: 'flex-start', maxWidth: 520 }}>
              <CheckCircleRounded sx={{ fontSize: 40, color: (t) => (t.palette.mode === 'dark' ? '#8AB4F8' : '#1A73E8') }} />
              <Typography variant="h4" component="h3" sx={{ fontWeight: 700 }}>Done. Just one step more.</Typography>
              <Typography>Check your inbox to confirm your subscription.</Typography>
              <Typography variant="body2" sx={{ opacity: 0.75 }}>
                Your information will be used in accordance with Forgeyn’s privacy policy. You may opt out at any time.
              </Typography>
            </Stack>
          ) : (
            <Stack spacing={3} sx={{ maxWidth: 640 }}>
              <Typography id="newsletter-title" variant="h3" component="h2" sx={{ fontWeight: 700, fontSize: { xs: 26, md: 32 } }}>
                Get the latest news from Forgeyn in your inbox
              </Typography>
              <Typography sx={{ opacity: 0.85 }}>Announcements, platform updates and engineering notes. No spam.</Typography>
              <Stack component="form" direction={{ xs: 'column', sm: 'row' }} spacing={1.5} noValidate onSubmit={submit}>
                <TextField
                  type="email"
                  label="Email address"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={Boolean(error)}
                  helperText={error}
                  autoComplete="email"
                  fullWidth
                  sx={{
                    bgcolor: 'background.paper',
                    '& .MuiOutlinedInput-root': { borderRadius: 1 },
                  }}
                />
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  sx={{
                    px: 4,
                    bgcolor: (t) => (t.palette.mode === 'dark' ? '#8AB4F8' : '#1A73E8'),
                    color: (t) => (t.palette.mode === 'dark' ? '#161514' : '#FFFFFF'),
                    '&:hover': { bgcolor: (t) => (t.palette.mode === 'dark' ? '#A8C7FA' : '#1765CC') },
                    whiteSpace: 'nowrap',
                  }}
                >
                  Sign up
                </Button>
              </Stack>
              <Typography variant="body2" sx={{ opacity: 0.7 }}>
                Your information will be used in accordance with Forgeyn’s privacy policy. You may opt out at any time.
              </Typography>
            </Stack>
          )}
        </Box>
      </Box>
    </Box>
  );
}
