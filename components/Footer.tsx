'use client';
import { Box, Container, Typography, Grid, Stack, Link, IconButton, Divider } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';

const footerSections = [
  {
    title: 'Platform',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Architecture', href: '#architecture' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Performance', href: '#performance' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '/docs' },
      { label: 'API Reference', href: '/api' },
      { label: 'Examples', href: '/examples' },
      { label: 'Tutorials', href: '/tutorials' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Blog', href: '/blog' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Security', href: '/security' },
      { label: 'Compliance', href: '/compliance' },
    ],
  },
];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'background.paper',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        pt: 8,
        pb: 4,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Brand Section */}
          <Grid item xs={12} md={4}>
            <Typography
              variant="h5"
              gutterBottom
              sx={{
                fontWeight: 800,
                background: 'linear-gradient(45deg, #00D9FF 30%, #7C4DFF 90%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              R2-D1 Geospatial
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              Serverless geospatial platform combining edge computing,
              zero-egress storage, and client-side analytics for blazing-fast
              performance at any scale.
            </Typography>
            <Stack direction="row" spacing={1}>
              <IconButton
                href="https://github.com"
                target="_blank"
                sx={{
                  color: 'text.secondary',
                  '&:hover': { color: 'primary.main' },
                }}
              >
                <GitHubIcon />
              </IconButton>
              <IconButton
                href="https://twitter.com"
                target="_blank"
                sx={{
                  color: 'text.secondary',
                  '&:hover': { color: 'primary.main' },
                }}
              >
                <TwitterIcon />
              </IconButton>
              <IconButton
                href="https://linkedin.com"
                target="_blank"
                sx={{
                  color: 'text.secondary',
                  '&:hover': { color: 'primary.main' },
                }}
              >
                <LinkedInIcon />
              </IconButton>
              <IconButton
                href="mailto:info@example.com"
                sx={{
                  color: 'text.secondary',
                  '&:hover': { color: 'primary.main' },
                }}
              >
                <EmailIcon />
              </IconButton>
            </Stack>
          </Grid>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <Grid item xs={6} sm={3} md={2} key={section.title}>
              <Typography
                variant="subtitle2"
                color="primary.main"
                gutterBottom
                sx={{ fontWeight: 700, mb: 2 }}
              >
                {section.title}
              </Typography>
              <Stack spacing={1}>
                {section.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    color="text.secondary"
                    underline="none"
                    sx={{
                      fontSize: '0.875rem',
                      transition: 'color 0.2s',
                      '&:hover': {
                        color: 'primary.main',
                      },
                    }}
                  >
                    {link.label}
                  </Link>
                ))}
              </Stack>
            </Grid>
          ))}
        </Grid>

        <Divider sx={{ my: 4, borderColor: 'rgba(255, 255, 255, 0.1)' }} />

        {/* Bottom Bar */}
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="body2" color="text.secondary">
              © {new Date().getFullYear()} R2-D1 Geospatial Platform. All rights reserved.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Stack
              direction="row"
              spacing={2}
              justifyContent={{ xs: 'flex-start', md: 'flex-end' }}
            >
              <Typography variant="caption" color="text.secondary">
                Powered by
              </Typography>
              <Link
                href="https://workers.cloudflare.com"
                target="_blank"
                color="primary.main"
                underline="none"
                sx={{ fontSize: '0.75rem', fontWeight: 600 }}
              >
                Cloudflare Workers
              </Link>
              <Typography variant="caption" color="text.secondary">
                •
              </Typography>
              <Link
                href="https://www.cloudflare.com/products/r2/"
                target="_blank"
                color="primary.main"
                underline="none"
                sx={{ fontSize: '0.75rem', fontWeight: 600 }}
              >
                R2 Storage
              </Link>
              <Typography variant="caption" color="text.secondary">
                •
              </Typography>
              <Link
                href="https://duckdb.org"
                target="_blank"
                color="primary.main"
                underline="none"
                sx={{ fontSize: '0.75rem', fontWeight: 600 }}
              >
                DuckDB
              </Link>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
