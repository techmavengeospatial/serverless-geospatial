'use client';
import { Box, Container, Typography, Grid, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Area,
  AreaChart,
} from 'recharts';

const queryPerformanceData = [
  { name: 'Traditional PostGIS', time: 2500, color: '#F44336' },
  { name: 'Cloud Database', time: 1800, color: '#FFA726' },
  { name: 'BigQuery', time: 1200, color: '#66BB6A' },
  { name: 'R2-D1 Platform', time: 85, color: '#00D9FF' },
];

const scalabilityData = [
  { requests: '1K', latency: 45 },
  { requests: '10K', latency: 52 },
  { requests: '100K', latency: 68 },
  { requests: '1M', latency: 75 },
  { requests: '10M', latency: 82 },
];

const costComparisonData = [
  { volume: '1TB', traditional: 2400, r2d1: 120 },
  { volume: '10TB', traditional: 24000, r2d1: 1200 },
  { volume: '100TB', traditional: 240000, r2d1: 12000 },
  { volume: '1PB', traditional: 2400000, r2d1: 120000 },
];

export default function PerformanceSection() {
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
            Unmatched
            <Box component="span" sx={{ color: 'primary.main' }}> Performance</Box>
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ mb: 8, maxWidth: 800, mx: 'auto' }}
          >
            Real-world benchmarks demonstrating speed, scalability, and cost efficiency
          </Typography>
        </motion.div>

        <Grid container spacing={4}>
          {/* Query Performance */}
          <Grid item xs={12} lg={6}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Paper
                sx={{
                  p: 4,
                  height: '100%',
                  background: 'linear-gradient(135deg, rgba(19, 47, 76, 0.6) 0%, rgba(10, 25, 41, 0.6) 100%)',
                  border: '1px solid rgba(0, 217, 255, 0.2)',
                  borderRadius: 3,
                }}
              >
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                  Query Performance
                  <Typography component="span" variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                    (avg response time in ms)
                  </Typography>
                </Typography>

                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={queryPerformanceData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis type="number" stroke="#90CAF9" />
                    <YAxis dataKey="name" type="category" width={150} stroke="#90CAF9" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#132F4C',
                        border: '1px solid rgba(0, 217, 255, 0.3)',
                        borderRadius: 8,
                      }}
                    />
                    <Bar dataKey="time" radius={[0, 8, 8, 0]}>
                      {queryPerformanceData.map((entry, index) => (
                        <Bar key={index} dataKey="time" fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>

                <Box sx={{ mt: 3 }}>
                  <Typography variant="h3" sx={{ color: '#00D9FF', fontWeight: 700 }}>
                    29x Faster
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Compared to traditional geospatial databases
                  </Typography>
                </Box>
              </Paper>
            </motion.div>
          </Grid>

          {/* Scalability */}
          <Grid item xs={12} lg={6}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Paper
                sx={{
                  p: 4,
                  height: '100%',
                  background: 'linear-gradient(135deg, rgba(19, 47, 76, 0.6) 0%, rgba(10, 25, 41, 0.6) 100%)',
                  border: '1px solid rgba(124, 77, 255, 0.2)',
                  borderRadius: 3,
                }}
              >
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                  Latency Under Load
                  <Typography component="span" variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                    (P95 latency in ms)
                  </Typography>
                </Typography>

                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={scalabilityData}>
                    <defs>
                      <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#7C4DFF" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#7C4DFF" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="requests" stroke="#90CAF9" />
                    <YAxis stroke="#90CAF9" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#132F4C',
                        border: '1px solid rgba(124, 77, 255, 0.3)',
                        borderRadius: 8,
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="latency"
                      stroke="#7C4DFF"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#colorLatency)"
                    />
                  </AreaChart>
                </ResponsiveContainer>

                <Box sx={{ mt: 3 }}>
                  <Typography variant="h3" sx={{ color: '#7C4DFF', fontWeight: 700 }}>
                    10M+ req/s
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Consistent performance at any scale
                  </Typography>
                </Box>
              </Paper>
            </motion.div>
          </Grid>

          {/* Cost Comparison */}
          <Grid item xs={12}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Paper
                sx={{
                  p: 4,
                  background: 'linear-gradient(135deg, rgba(19, 47, 76, 0.6) 0%, rgba(10, 25, 41, 0.6) 100%)',
                  border: '1px solid rgba(102, 187, 106, 0.2)',
                  borderRadius: 3,
                }}
              >
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 1 }}>
                  Cost Comparison
                  <Typography component="span" variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                    (monthly cost in USD)
                  </Typography>
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Traditional cloud databases vs R2-D1 Platform (includes storage + egress)
                </Typography>

                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={costComparisonData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="volume" stroke="#90CAF9" />
                    <YAxis stroke="#90CAF9" scale="log" domain={[100, 10000000]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#132F4C',
                        border: '1px solid rgba(102, 187, 106, 0.3)',
                        borderRadius: 8,
                      }}
                      formatter={(value: number) => `$${value.toLocaleString()}`}
                    />
                    <Line
                      type="monotone"
                      dataKey="traditional"
                      stroke="#F44336"
                      strokeWidth={3}
                      name="Traditional Cloud"
                      dot={{ r: 6 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="r2d1"
                      stroke="#66BB6A"
                      strokeWidth={3}
                      name="R2-D1 Platform"
                      dot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>

                <Grid container spacing={4} sx={{ mt: 2 }}>
                  <Grid item xs={12} md={4}>
                    <Typography variant="h4" sx={{ color: '#66BB6A', fontWeight: 700 }}>
                      95% Savings
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      On storage and bandwidth costs
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Typography variant="h4" sx={{ color: '#00D9FF', fontWeight: 700 }}>
                      $0 Egress
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Unlimited data transfer from R2
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Typography variant="h4" sx={{ color: '#7C4DFF', fontWeight: 700 }}>
                      Pay-as-you-go
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      No minimum fees or commitments
                    </Typography>
                  </Grid>
                </Grid>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
