import { useState, useEffect } from 'react';
import {
  Grid,
  Box,
  Typography,
  Card,
  CardContent,
  Paper,
  Divider,
  useTheme,
} from '@mui/material';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as ChartTooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { shipmentService } from '../services/api';
import { ChartSkeleton } from '../components/SkeletonLoader';

const Analytics = () => {
  const theme = useTheme();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    summary: { Total: 0, Pending: 0, 'Picked Up': 0, 'In Transit': 0, 'Out For Delivery': 0, Delivered: 0 },
    statusDistribution: [],
    monthlyTrends: [],
    successRate: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await shipmentService.getAnalyticsSummary();
      if (res.success) {
        setStats(res.data);
      }
    } catch (error) {
      console.error(error);
      toast.error('Failed to load analytics.');
    } finally {
      setLoading(false);
    }
  };

  const PIE_COLORS = ['#F59E0B', '#3B82F6', '#2563EB', '#8B5CF6', '#22C55E'];

  // Calculate trends for line chart (e.g. cumulative volume growth)
  const getLineData = () => {
    let accumulated = 0;
    return stats.monthlyTrends.map((trend) => {
      accumulated += trend.count;
      return {
        month: trend.month,
        monthlyVolume: trend.count,
        cumulativeVolume: accumulated,
      };
    });
  };

  const lineData = getLineData();

  if (loading) {
    return (
      <Box sx={{ py: 2 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 4, fontFamily: 'Outfit' }}>
          Logistics Analytics
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <ChartSkeleton />
          </Grid>
          <Grid item xs={12} md={6}>
            <ChartSkeleton />
          </Grid>
        </Grid>
      </Box>
    );
  }

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
    >
      {/* Title & Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, fontFamily: 'Outfit', color: 'text.primary', letterSpacing: '-0.5px' }}>
          Logistics Performance Analytics
        </Typography>
        <Typography variant="body2" color="text.secondary">
          In-depth reports on delivery performance, volume metrics, and service quality.
        </Typography>
      </Box>

      {/* Grid containing Charts */}
      <Grid container spacing={3}>
        {/* Chart 1: Monthly Shipments volume */}
        <Grid item xs={12} md={6}>
          <Card sx={{ p: 2 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontFamily: 'Outfit' }}>
                Shipment Volume Comparison
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Comparison of monthly package registration volume.
              </Typography>
              <Box sx={{ width: '100%', height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats.monthlyTrends}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme.palette.divider} />
                    <XAxis dataKey="month" tick={{ fill: theme.palette.text.secondary, fontSize: 11 }} tickLine={false} />
                    <YAxis tick={{ fill: theme.palette.text.secondary, fontSize: 11 }} tickLine={false} />
                    <ChartTooltip
                      contentStyle={{
                        backgroundColor: theme.palette.background.paper,
                        borderColor: theme.palette.divider,
                        borderRadius: 8,
                        color: theme.palette.text.primary,
                      }}
                    />
                    <Legend />
                    <Bar name="Shipments Registered" dataKey="count" fill="#2563EB" radius={[4, 4, 0, 0]} barSize={32} />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Chart 2: Shipment Status Distribution */}
        <Grid item xs={12} md={6}>
          <Card sx={{ p: 2 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontFamily: 'Outfit' }}>
                Delivery Cycle Distribution
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Proportional share of packages across all staging checkpoints.
              </Typography>
              <Box sx={{ width: '100%', height: 300, display: 'flex', alignItems: 'center' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={stats.statusDistribution.filter(s => s.value > 0)}
                      cx="50%"
                      cy="50%"
                      labelLine={true}
                      label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                      outerRadius={90}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {stats.statusDistribution.filter(s => s.value > 0).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <ChartTooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Chart 3: Shipment Trend Analysis */}
        <Grid item xs={12} md={8}>
          <Card sx={{ p: 2 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontFamily: 'Outfit' }}>
                Shipment Trend Analysis
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Growth trend charting monthly volume and cumulative registrations.
              </Typography>
              <Box sx={{ width: '100%', height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={lineData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme.palette.divider} />
                    <XAxis dataKey="month" tick={{ fill: theme.palette.text.secondary, fontSize: 11 }} tickLine={false} />
                    <YAxis tick={{ fill: theme.palette.text.secondary, fontSize: 11 }} tickLine={false} />
                    <ChartTooltip
                      contentStyle={{
                        backgroundColor: theme.palette.background.paper,
                        borderColor: theme.palette.divider,
                        borderRadius: 8,
                        color: theme.palette.text.primary,
                      }}
                    />
                    <Legend />
                    <Line name="Monthly Volume" type="monotone" dataKey="monthlyVolume" stroke="#F59E0B" strokeWidth={3} activeDot={{ r: 8 }} />
                    <Line name="Cumulative Growth" type="monotone" dataKey="cumulativeVolume" stroke="#2563EB" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Chart 4: Delivery Success Rate Gauge */}
        <Grid item xs={12} md={4}>
          <Card sx={{ p: 2, height: '100%' }}>
            <CardContent sx={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontFamily: 'Outfit' }}>
                  Fulfillment Success Index
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Radial evaluation of package deliveries.
                </Typography>
              </Box>

              <Box sx={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', height: 200 }}>
                {/* Radial Gauge Pie */}
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Success', value: stats.successRate },
                        { name: 'Remaining', value: 100 - stats.successRate },
                      ]}
                      cx="50%"
                      cy="100%"
                      startAngle={180}
                      endAngle={0}
                      innerRadius={80}
                      outerRadius={100}
                      paddingAngle={0}
                      dataKey="value"
                    >
                      <Cell fill="#22C55E" />
                      <Cell fill={theme.palette.mode === 'light' ? '#E2E8F0' : '#1F2937'} />
                    </Pie>
                    <ChartTooltip />
                  </PieChart>
                </ResponsiveContainer>

                <Box sx={{ position: 'absolute', bottom: 10, textAlign: 'center' }}>
                  <Typography variant="h3" sx={{ fontWeight: 850, fontFamily: 'Outfit', color: 'success.main' }}>
                    {stats.successRate}%
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                    Fulfillment Rate
                  </Typography>
                </Box>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Box>
                <Typography variant="body2" color="text.secondary" paragraph>
                  A higher success rate indicates quick delivery lifecycles. We recommend keeping this index above 85% for optimal logistics operation.
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Analytics;
