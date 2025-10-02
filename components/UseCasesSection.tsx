'use client';
import { Box, Container, Typography, Grid, Card, CardContent, CardMedia, Stack, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import BusinessIcon from '@mui/icons-material/Business';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import NaturePeopleIcon from '@mui/icons-material/NaturePeople';
import WaterIcon from '@mui/icons-material/Water';
import SatelliteIcon from '@mui/icons-material/Satellite';

const useCases = [
  {
    icon: DirectionsCarIcon,
    title: 'Fleet & Logistics',
    description: 'Real-time vehicle tracking, route optimization, and geofencing with sub-100ms query response times.',
    color: '#00D9FF',
    tags: ['Real-time Tracking', 'Route Optimization', 'Geofencing', 'Analytics'],
    metrics: ['10M+ vehicles', '< 50ms latency', '99.99% uptime'],
  },
  {
    icon: BusinessIcon,
    title: 'Smart Cities',
    description: 'Urban planning, infrastructure management, and citizen services powered by geospatial intelligence.',
    color: '#7C4DFF',
    tags: ['Urban Planning', 'Infrastructure', 'IoT Integration', '3D Visualization'],
    metrics: ['City-scale data', 'Multi-layer analysis', 'Public APIs'],
  },
  {
    icon: LocalShippingIcon,
    title: 'Supply Chain',
    description: 'Warehouse optimization, delivery routing, and asset tracking across global supply chains.',
    color: '#66BB6A',
    tags: ['Warehouse Mgmt', 'Last-mile', 'Asset Tracking', 'Predictive Analytics'],
    metrics: ['Global coverage', 'Multi-depot routing', 'Real-time updates'],
  },
  {
    icon: NaturePeopleIcon,
    title: 'Environmental Monitoring',
    description: 'Climate analysis, deforestation tracking, and environmental impact assessment at scale.',
    color: '#FFA726',
    tags: ['Climate Data', 'Satellite Imagery', 'Time Series', 'Change Detection'],
    metrics: ['Petabyte-scale', 'Historical analysis', 'Trend forecasting'],
  },
  {
    icon: WaterIcon,
    title: 'Natural Resources',
    description: 'Water management, soil analysis, and agricultural optimization using geospatial data.',
    color: '#00D9FF',
    tags: ['Agriculture', 'Water Resources', 'Soil Analysis', 'Yield Prediction'],
    metrics: ['Multi-spectral data', 'Temporal analysis', 'ML integration'],
  },
  {
    icon: SatelliteIcon,
    title: 'Satellite Imagery',
    description: 'Process and analyze satellite imagery with COG support and on-the-fly analytics.',
    color: '#7C4DFF',
    tags: ['COG Processing', 'NDVI Analysis', 'Cloud-optimized', 'Streaming'],
    metrics: ['TB+ imagery', 'Band math', 'Fast rendering'],
  },
];

export default function UseCasesSection() {
  return (
    <Box sx={{ py: 12, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Typography variant="h2" align="center" gutterBottom sx={{ mb: 2 }}>
            Built for
            <Box component="span" sx={{ color: 'primary.main' }}> Every </Box>
            Industry
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ mb: 8, maxWidth: 800, mx: 'auto' }}
          >
            From real-time logistics to environmental monitoring,
            power your geospatial applications at any scale
          </Typography>
        </motion.div>

        <Grid container spacing={4}>
          {useCases.map((useCase, index) => (
            <Grid item xs={12} md={6} lg={4} key={useCase.title}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    background: 'linear-gradient(135deg, rgba(19, 47, 76, 0.8) 0%, rgba(10, 25, 41, 0.8) 100%)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: `0 12px 24px ${useCase.color}40`,
                      borderColor: useCase.color,
                      '& .icon-box': {
                        transform: 'scale(1.1)',
                        boxShadow: `0 8px 16px ${useCase.color}60`,
                      },
                    },
                  }}
                >
                  <CardContent sx={{ flexGrow: 1, p: 3 }}>
                    <Box
                      className="icon-box"
                      sx={{
                        width: 64,
                        height: 64,
                        borderRadius: 2,
                        background: `linear-gradient(135deg, ${useCase.color}, ${useCase.color}CC)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 2,
                        transition: 'all 0.3s ease',
                      }}
                    >
                      <useCase.icon sx={{ fontSize: 36, color: 'white' }} />
                    </Box>

                    <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 1 }}>
                      {useCase.title}
                    </Typography>

                    <Typography variant="body2" color="text.secondary" paragraph>
                      {useCase.description}
                    </Typography>

                    <Stack spacing={1} sx={{ mb: 2 }}>
                      <Typography variant="caption" sx={{ color: useCase.color, fontWeight: 600 }}>
                        CAPABILITIES
                      </Typography>
                      <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                        {useCase.tags.map((tag) => (
                          <Chip
                            key={tag}
                            label={tag}
                            size="small"
                            sx={{
                              fontSize: '0.7rem',
                              height: 24,
                              bgcolor: 'rgba(255, 255, 255, 0.05)',
                              border: '1px solid rgba(255, 255, 255, 0.1)',
                              color: 'text.secondary',
                            }}
                          />
                        ))}
                      </Stack>
                    </Stack>

                    <Box
                      sx={{
                        mt: 2,
                        pt: 2,
                        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                      }}
                    >
                      <Typography variant="caption" sx={{ color: useCase.color, fontWeight: 600, mb: 1, display: 'block' }}>
                        KEY METRICS
                      </Typography>
                      <Stack spacing={0.5}>
                        {useCase.metrics.map((metric) => (
                          <Typography key={metric} variant="caption" color="text.secondary">
                            • {metric}
                          </Typography>
                        ))}
                      </Stack>
                    </Box>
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
