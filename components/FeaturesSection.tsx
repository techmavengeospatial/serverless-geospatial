'use client';
import { Box, Container, Typography, Grid, Card, CardContent } from '@mui/material';
import { motion } from 'framer-motion';
import CloudIcon from '@mui/icons-material/Cloud';
import SpeedIcon from '@mui/icons-material/Speed';
import StorageIcon from '@mui/icons-material/Storage';
import PublicIcon from '@mui/icons-material/Public';
import SecurityIcon from '@mui/icons-material/Security';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import LayersIcon from '@mui/icons-material/Layers';
import CodeIcon from '@mui/icons-material/Code';

const features = [
  {
    icon: CloudIcon,
    title: 'Edge Computing',
    description: 'DuckDB-WASM running on Cloudflare Workers at 300+ locations worldwide for ultra-low latency.',
    color: '#00D9FF',
  },
  {
    icon: StorageIcon,
    title: 'Zero-Egress Storage',
    description: 'R2 object storage with $0 egress fees. Store petabytes of GeoParquet data without bandwidth costs.',
    color: '#7C4DFF',
  },
  {
    icon: SpeedIcon,
    title: 'Sub-100ms Queries',
    description: 'Columnar GeoParquet format with spatial indexing delivers lightning-fast analytical queries.',
    color: '#66BB6A',
  },
  {
    icon: PublicIcon,
    title: 'Hybrid Architecture',
    description: 'Intelligent query routing between edge workers and client-side analytics for optimal performance.',
    color: '#FFA726',
  },
  {
    icon: LayersIcon,
    title: 'OGC API Compliant',
    description: 'Full implementation of OGC API Features with vector tiles, CQL filtering, and spatial operations.',
    color: '#00D9FF',
  },
  {
    icon: CodeIcon,
    title: 'DuckDB SQL',
    description: 'Powerful SQL analytics with spatial extensions. Query GeoParquet, GeoJSON, and vector tiles.',
    color: '#7C4DFF',
  },
  {
    icon: TrendingUpIcon,
    title: 'Infinite Scale',
    description: 'Serverless architecture scales automatically from zero to millions of requests per second.',
    color: '#66BB6A',
  },
  {
    icon: SecurityIcon,
    title: 'Enterprise Security',
    description: 'Built-in authentication, rate limiting, and data encryption. SOC2 compliant infrastructure.',
    color: '#F44336',
  },
];

export default function FeaturesSection() {
  return (
    <Box sx={{ py: 12, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Typography
            variant="h2"
            align="center"
            gutterBottom
            sx={{ mb: 2 }}
          >
            Everything You Need for
            <Box component="span" sx={{ color: 'primary.main' }}> Geospatial </Box>
            Excellence
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ mb: 8, maxWidth: 800, mx: 'auto' }}
          >
            Production-ready platform combining the best of edge computing,
            columnar storage, and modern web technologies
          </Typography>
        </motion.div>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={feature.title}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card
                  sx={{
                    height: '100%',
                    background: 'linear-gradient(135deg, rgba(19, 47, 76, 0.8) 0%, rgba(10, 25, 41, 0.8) 100%)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: `0 12px 24px ${feature.color}40`,
                      borderColor: feature.color,
                    },
                  }}
                >
                  <CardContent>
                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: 2,
                        background: `linear-gradient(135deg, ${feature.color}20, ${feature.color}40)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 2,
                      }}
                    >
                      <feature.icon sx={{ fontSize: 32, color: feature.color }} />
                    </Box>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
