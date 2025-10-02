'use client';
import { Box, Container, Typography, Grid, Paper, Stack, Button } from '@mui/material';
import { motion } from 'framer-motion';
import DownloadIcon from '@mui/icons-material/Download';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import SettingsIcon from '@mui/icons-material/Settings';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';

const steps = [
  {
    number: '01',
    title: 'Install Dependencies',
    icon: DownloadIcon,
    color: '#00D9FF',
    code: `# Clone the repository
git clone https://github.com/your-org/r2-d1-datacatalog

# Install dependencies
cd cloudflare-infrastructure
npm install`,
    description: 'Get started with the platform in seconds',
  },
  {
    number: '02',
    title: 'Configure Environment',
    icon: SettingsIcon,
    color: '#7C4DFF',
    code: `# Setup R2 buckets
npm run setup:r2

# Initialize D1 database
npm run setup:d1

# Configure data catalog
npm run setup:data-catalog`,
    description: 'Set up your Cloudflare infrastructure',
  },
  {
    number: '03',
    title: 'Deploy to Edge',
    icon: RocketLaunchIcon,
    color: '#66BB6A',
    code: `# Deploy to Cloudflare Workers
npm run deploy

# Your API is now live at:
# https://your-worker.workers.dev`,
    description: 'Deploy globally in under 60 seconds',
  },
  {
    number: '04',
    title: 'Start Querying',
    icon: PlayCircleOutlineIcon,
    color: '#FFA726',
    code: `# Query geospatial data
curl https://your-worker.workers.dev/\\
  collections/buildings/items?\\
  bbox=-122.5,37.7,-122.3,37.9&\\
  limit=100`,
    description: 'Start making queries immediately',
  },
];

export default function GettingStartedSection() {
  return (
    <Box id="getting-started" sx={{ py: 12, bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Typography variant="h2" align="center" gutterBottom sx={{ mb: 2 }}>
            Get Started in
            <Box component="span" sx={{ color: 'primary.main' }}> Minutes</Box>
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ mb: 8, maxWidth: 800, mx: 'auto' }}
          >
            Simple setup process to get your geospatial platform running on the edge
          </Typography>
        </motion.div>

        <Grid container spacing={4}>
          {steps.map((step, index) => (
            <Grid item xs={12} md={6} key={step.number}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    height: '100%',
                    p: 4,
                    background: 'linear-gradient(135deg, rgba(19, 47, 76, 0.6) 0%, rgba(10, 25, 41, 0.6) 100%)',
                    backdropFilter: 'blur(10px)',
                    border: `2px solid ${step.color}40`,
                    borderRadius: 3,
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      borderColor: step.color,
                      transform: 'translateY(-4px)',
                      boxShadow: `0 12px 24px ${step.color}40`,
                    },
                  }}
                >
                  {/* Step Number Background */}
                  <Box
                    sx={{
                      position: 'absolute',
                      top: -20,
                      right: -20,
                      fontSize: '120px',
                      fontWeight: 900,
                      color: step.color,
                      opacity: 0.05,
                      lineHeight: 1,
                    }}
                  >
                    {step.number}
                  </Box>

                  <Stack spacing={2} sx={{ position: 'relative', zIndex: 1 }}>
                    {/* Icon and Title */}
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box
                        sx={{
                          width: 56,
                          height: 56,
                          borderRadius: 2,
                          background: `linear-gradient(135deg, ${step.color}, ${step.color}CC)`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <step.icon sx={{ fontSize: 32, color: 'white' }} />
                      </Box>
                      <Box>
                        <Typography
                          variant="overline"
                          sx={{ color: step.color, fontWeight: 700, letterSpacing: 1 }}
                        >
                          Step {step.number}
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 600 }}>
                          {step.title}
                        </Typography>
                      </Box>
                    </Stack>

                    {/* Description */}
                    <Typography variant="body2" color="text.secondary">
                      {step.description}
                    </Typography>

                    {/* Code Block */}
                    <Box
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        bgcolor: 'rgba(0, 0, 0, 0.4)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        fontFamily: 'monospace',
                        fontSize: '0.875rem',
                        overflow: 'auto',
                      }}
                    >
                      <pre style={{ margin: 0, color: '#E0E0E0' }}>
                        <code>{step.code}</code>
                      </pre>
                    </Box>
                  </Stack>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Documentation CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Paper
            sx={{
              mt: 6,
              p: 6,
              textAlign: 'center',
              background: 'linear-gradient(135deg, rgba(0, 217, 255, 0.1), rgba(124, 77, 255, 0.1))',
              border: '1px solid rgba(0, 217, 255, 0.3)',
              borderRadius: 3,
            }}
          >
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
              Need More Details?
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3, maxWidth: 600, mx: 'auto' }}>
              Explore our comprehensive documentation covering architecture, API reference,
              deployment guides, and best practices
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
              <Button
                variant="contained"
                size="large"
                sx={{
                  background: 'linear-gradient(45deg, #00D9FF 30%, #7C4DFF 90%)',
                  boxShadow: '0 3px 5px 2px rgba(0, 217, 255, .3)',
                }}
              >
                View Documentation
              </Button>
              <Button
                variant="outlined"
                size="large"
                sx={{
                  borderColor: 'primary.main',
                  color: 'primary.main',
                }}
              >
                API Reference
              </Button>
              <Button
                variant="outlined"
                size="large"
                sx={{
                  borderColor: 'secondary.main',
                  color: 'secondary.main',
                }}
              >
                Examples & Tutorials
              </Button>
            </Stack>
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
}
