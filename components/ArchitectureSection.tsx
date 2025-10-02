'use client';
import { Box, Container, Typography, Grid, Paper, Stack, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import DnsIcon from '@mui/icons-material/Dns';
import StorageIcon from '@mui/icons-material/Storage';
import LaptopIcon from '@mui/icons-material/Laptop';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const architectureLayers = [
  {
    title: 'Client Layer',
    icon: LaptopIcon,
    color: '#00D9FF',
    components: [
      'Next.js PWA',
      'Deck.gl Visualization',
      'DuckDB-WASM Analytics',
      'IndexedDB Cache',
      'MapLibre GL',
      '3D Gaussian Splatting',
    ],
  },
  {
    title: 'Edge Layer',
    icon: DnsIcon,
    color: '#7C4DFF',
    components: [
      'Cloudflare Workers',
      'DuckDB-WASM Engine',
      'OGC API Features',
      'Vector Tile Generation',
      'Spatial Analytics',
      'Query Routing',
    ],
  },
  {
    title: 'Storage Layer',
    icon: StorageIcon,
    color: '#66BB6A',
    components: [
      'R2 Object Storage',
      'GeoParquet Files',
      'Apache Iceberg Catalog',
      'D1 Metadata',
      'KV Cache',
      'Tile Cache',
    ],
  },
];

export default function ArchitectureSection() {
  return (
    <Box sx={{ py: 12, bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Typography variant="h2" align="center" gutterBottom sx={{ mb: 2 }}>
            Three-Tier
            <Box component="span" sx={{ color: 'primary.main' }}> Hybrid </Box>
            Architecture
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ mb: 8, maxWidth: 800, mx: 'auto' }}
          >
            Intelligent workload distribution across client, edge, and storage layers
            for optimal performance and cost efficiency
          </Typography>
        </motion.div>

        <Grid container spacing={4} alignItems="stretch">
          {architectureLayers.map((layer, index) => (
            <Grid item xs={12} md={4} key={layer.title}>
              <motion.div
                initial={{ opacity: 0, x: index === 0 ? -20 : index === 2 ? 20 : 0, y: index === 1 ? -20 : 0 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    height: '100%',
                    p: 4,
                    background: `linear-gradient(135deg, ${layer.color}10, ${layer.color}05)`,
                    border: `2px solid ${layer.color}40`,
                    borderRadius: 3,
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      borderColor: layer.color,
                      transform: 'translateY(-8px)',
                      boxShadow: `0 12px 32px ${layer.color}30`,
                    },
                  }}
                >
                  {/* Background Icon */}
                  <Box
                    sx={{
                      position: 'absolute',
                      top: -20,
                      right: -20,
                      opacity: 0.1,
                    }}
                  >
                    <layer.icon sx={{ fontSize: 200, color: layer.color }} />
                  </Box>

                  <Box sx={{ position: 'relative', zIndex: 1 }}>
                    <Box
                      sx={{
                        width: 64,
                        height: 64,
                        borderRadius: 2,
                        background: `linear-gradient(135deg, ${layer.color}, ${layer.color}CC)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 3,
                      }}
                    >
                      <layer.icon sx={{ fontSize: 36, color: 'white' }} />
                    </Box>

                    <Typography variant="h5" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
                      {layer.title}
                    </Typography>

                    <Stack spacing={1.5}>
                      {layer.components.map((component) => (
                        <Chip
                          key={component}
                          label={component}
                          size="small"
                          sx={{
                            bgcolor: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            color: 'text.primary',
                            '&:hover': {
                              bgcolor: `${layer.color}20`,
                              borderColor: layer.color,
                            },
                          }}
                        />
                      ))}
                    </Stack>
                  </Box>
                </Paper>
              </motion.div>

              {/* Arrow between layers */}
              {index < 2 && (
                <Box
                  sx={{
                    display: { xs: 'none', md: 'flex' },
                    position: 'absolute',
                    top: '50%',
                    right: -16,
                    transform: 'translateY(-50%)',
                    zIndex: 2,
                  }}
                >
                  <motion.div
                    animate={{ x: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <ArrowForwardIcon sx={{ fontSize: 32, color: 'primary.main' }} />
                  </motion.div>
                </Box>
              )}
            </Grid>
          ))}
        </Grid>

        {/* Data Flow Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <Paper
            sx={{
              mt: 6,
              p: 4,
              background: 'linear-gradient(135deg, rgba(0, 217, 255, 0.05), rgba(124, 77, 255, 0.05))',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: 3,
            }}
          >
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
              Intelligent Query Routing
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              The platform automatically determines the optimal execution location for each query:
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <Typography variant="subtitle2" sx={{ color: '#00D9FF', mb: 1 }}>
                  Client Execution
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Lightweight queries, interactive visualizations, cached data analysis
                </Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant="subtitle2" sx={{ color: '#7C4DFF', mb: 1 }}>
                  Edge Execution
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Complex analytics, large datasets, tile generation, spatial operations
                </Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant="subtitle2" sx={{ color: '#66BB6A', mb: 1 }}>
                  Storage Optimization
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Columnar format, spatial partitioning, metadata pruning, smart caching
                </Typography>
              </Grid>
            </Grid>
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
}
