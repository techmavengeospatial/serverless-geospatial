'use client';
import { Box, Container, Typography, Grid, Paper, Button, Stack, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import CodeIcon from '@mui/icons-material/Code';
import MapIcon from '@mui/icons-material/Map';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import DataObjectIcon from '@mui/icons-material/DataObject';

const demos = [
  {
    title: 'Vector Tile Generation',
    description: 'Dynamic MVT generation from GeoParquet at edge locations',
    icon: MapIcon,
    color: '#00D9FF',
    code: `// Generate vector tiles on-the-fly
GET /tiles/{z}/{x}/{y}.mvt

// With collection filtering
GET /tiles/{z}/{x}/{y}.mvt?collection=buildings

// Response: Mapbox Vector Tile (MVT)`,
    capabilities: ['Real-time Generation', 'Spatial Indexing', 'Edge Caching', 'Mapbox Compatible'],
  },
  {
    title: 'Spatial Analytics',
    description: 'Run complex geospatial queries with DuckDB SQL',
    icon: AnalyticsIcon,
    color: '#7C4DFF',
    code: `// Spatial analytics query
POST /api/analytics/spatial

{
  "query": "SELECT COUNT(*), ST_Union(geometry)
           FROM buildings
           WHERE ST_Within(geometry, $bbox)",
  "parameters": {
    "bbox": [-122.5, 37.7, -122.3, 37.9]
  }
}`,
    capabilities: ['DuckDB-WASM', 'Spatial Functions', 'Sub-100ms Response', 'Columnar Processing'],
  },
  {
    title: 'OGC API Features',
    description: 'Standard-compliant geospatial API with CQL filtering',
    icon: CodeIcon,
    color: '#66BB6A',
    code: `// Query features with OGC API
GET /collections/buildings/items?
  bbox=-122.5,37.7,-122.3,37.9&
  limit=1000&
  properties=height,type&
  cql=height > 100

// Response: GeoJSON Feature Collection`,
    capabilities: ['OGC Compliant', 'CQL Filtering', 'Pagination', 'GeoJSON Output'],
  },
  {
    title: 'Data Pipelines',
    description: 'Automated ETL from various sources to GeoParquet',
    icon: DataObjectIcon,
    color: '#FFA726',
    code: `# Pipeline configuration (YAML)
source:
  type: esri_feature_service
  url: https://services.arcgis.com/...

transformations:
  - type: sql
    query: SELECT *, ST_Transform(geometry, 4326)
           FROM source

destination:
  type: r2_geoparquet
  bucket: geospatial-data`,
    capabilities: ['ESRI Integration', 'SQL Transform', 'Auto Partitioning', 'Scheduled Runs'],
  },
];

export default function DemoSection() {
  return (
    <Box id="demo" sx={{ py: 12, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Typography variant="h2" align="center" gutterBottom sx={{ mb: 2 }}>
            See It In
            <Box component="span" sx={{ color: 'primary.main' }}> Action</Box>
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ mb: 8, maxWidth: 800, mx: 'auto' }}
          >
            Interactive examples demonstrating the platform's capabilities
          </Typography>
        </motion.div>

        <Grid container spacing={4}>
          {demos.map((demo, index) => (
            <Grid item xs={12} lg={6} key={demo.title}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    height: '100%',
                    background: 'linear-gradient(135deg, rgba(19, 47, 76, 0.6) 0%, rgba(10, 25, 41, 0.6) 100%)',
                    backdropFilter: 'blur(10px)',
                    border: `1px solid ${demo.color}40`,
                    borderRadius: 3,
                    overflow: 'hidden',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      borderColor: demo.color,
                      boxShadow: `0 8px 32px ${demo.color}40`,
                    },
                  }}
                >
                  {/* Header */}
                  <Box
                    sx={{
                      p: 3,
                      background: `linear-gradient(135deg, ${demo.color}20, ${demo.color}10)`,
                      borderBottom: `1px solid ${demo.color}40`,
                    }}
                  >
                    <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: 2,
                          background: `linear-gradient(135deg, ${demo.color}, ${demo.color}CC)`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <demo.icon sx={{ fontSize: 28, color: 'white' }} />
                      </Box>
                      <Box flex={1}>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          {demo.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {demo.description}
                        </Typography>
                      </Box>
                    </Stack>
                  </Box>

                  {/* Code Example */}
                  <Box
                    sx={{
                      p: 3,
                      bgcolor: 'rgba(0, 0, 0, 0.4)',
                      fontFamily: 'monospace',
                      fontSize: '0.875rem',
                      overflow: 'auto',
                      maxHeight: 200,
                    }}
                  >
                    <pre style={{ margin: 0, color: '#E0E0E0' }}>
                      <code>{demo.code}</code>
                    </pre>
                  </Box>

                  {/* Capabilities */}
                  <Box sx={{ p: 3 }}>
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                      {demo.capabilities.map((capability) => (
                        <Chip
                          key={capability}
                          label={capability}
                          size="small"
                          sx={{
                            bgcolor: `${demo.color}20`,
                            color: demo.color,
                            border: `1px solid ${demo.color}40`,
                            fontWeight: 500,
                          }}
                        />
                      ))}
                    </Stack>
                  </Box>

                  {/* Action Button */}
                  <Box sx={{ p: 3, pt: 0 }}>
                    <Button
                      fullWidth
                      variant="outlined"
                      sx={{
                        borderColor: demo.color,
                        color: demo.color,
                        '&:hover': {
                          borderColor: demo.color,
                          bgcolor: `${demo.color}10`,
                        },
                      }}
                    >
                      Try This Example
                    </Button>
                  </Box>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Live Demo CTA */}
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
              Ready to Explore the Full Demo?
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3, maxWidth: 600, mx: 'auto' }}>
              Experience the complete platform with interactive maps, real-time analytics,
              and live data visualization
            </Typography>
            <Button
              variant="contained"
              size="large"
              sx={{
                background: 'linear-gradient(45deg, #00D9FF 30%, #7C4DFF 90%)',
                boxShadow: '0 3px 5px 2px rgba(0, 217, 255, .3)',
              }}
            >
              Launch Interactive Demo
            </Button>
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
}
