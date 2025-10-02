'use client';
import { Box, Container, Typography, Button, Stack, Grid } from '@mui/material';
import { motion } from 'framer-motion';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import GitHubIcon from '@mui/icons-material/GitHub';

export default function HeroSection() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(180deg, #0A1929 0%, #132F4C 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Animated background grid */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `
            linear-gradient(rgba(0, 217, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 217, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          opacity: 0.3,
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={7}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Typography
                variant="overline"
                sx={{
                  color: 'primary.main',
                  fontWeight: 700,
                  letterSpacing: 2,
                  mb: 2,
                }}
              >
                SERVERLESS GEOSPATIAL PLATFORM
              </Typography>

              <Typography variant="h1" gutterBottom sx={{ mb: 3 }}>
                Edge-Powered
                <br />
                <Box component="span" sx={{ color: 'primary.main' }}>
                  Geospatial Analytics
                </Box>
              </Typography>

              <Typography
                variant="h5"
                color="text.secondary"
                sx={{ mb: 4, maxWidth: 600, lineHeight: 1.6 }}
              >
                Hybrid platform combining Cloudflare Workers edge computing,
                zero-egress R2 storage, and client-side DuckDB-WASM for blazing-fast
                geospatial processing.
              </Typography>

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<RocketLaunchIcon />}
                  sx={{
                    background: 'linear-gradient(45deg, #00D9FF 30%, #7C4DFF 90%)',
                    boxShadow: '0 3px 5px 2px rgba(0, 217, 255, .3)',
                  }}
                  href="#getting-started"
                >
                  Get Started
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<PlayArrowIcon />}
                  href="#demo"
                >
                  Live Demo
                </Button>
                <Button
                  variant="text"
                  size="large"
                  startIcon={<GitHubIcon />}
                  href="https://github.com"
                  sx={{ color: 'text.secondary' }}
                >
                  View on GitHub
                </Button>
              </Stack>
            </motion.div>
          </Grid>

          <Grid item xs={12} md={5}>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Box
                sx={{
                  background: 'linear-gradient(135deg, rgba(0, 217, 255, 0.1) 0%, rgba(124, 77, 255, 0.1) 100%)',
                  borderRadius: 4,
                  p: 4,
                  border: '1px solid rgba(0, 217, 255, 0.2)',
                }}
              >
                <Stack spacing={2}>
                  {[
                    { label: 'Query Speed', value: '< 100ms', color: 'primary.main' },
                    { label: 'Edge Locations', value: '300+', color: 'secondary.main' },
                    { label: 'Storage Cost', value: '$0 Egress', color: 'success.main' },
                    { label: 'Scalability', value: 'Unlimited', color: 'warning.main' },
                  ].map((metric, idx) => (
                    <motion.div
                      key={metric.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.4 + idx * 0.1 }}
                    >
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          p: 2,
                          borderRadius: 2,
                          bgcolor: 'rgba(0, 0, 0, 0.2)',
                        }}
                      >
                        <Typography variant="body2" color="text.secondary">
                          {metric.label}
                        </Typography>
                        <Typography
                          variant="h6"
                          sx={{ color: metric.color, fontWeight: 700 }}
                        >
                          {metric.value}
                        </Typography>
                      </Box>
                    </motion.div>
                  ))}
                </Stack>
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
