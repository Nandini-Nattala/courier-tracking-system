import { useState, useEffect } from 'react';
import { useNavigate, Link, useOutletContext } from 'react-router-dom';
import {
  Grid,
  Box,
  Typography,
  Tooltip,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Chip,
  IconButton,
  useTheme,
} from '@mui/material';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import {
  MdLocalShipping,
  MdPendingActions,
  MdDirectionsRun,
  MdDoneAll,
  MdPlaylistPlay,
  MdArrowForward,
  MdRemoveRedEye,
} from 'react-icons/md';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as ChartTooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { shipmentService } from '../services/api';
import { CardSkeleton } from '../components/SkeletonLoader';

const Dashboard = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { requestAuth } = useOutletContext();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    summary: { Total: 0, Pending: 0, 'Picked Up': 0, 'In Transit': 0, 'Out For Delivery': 0, Delivered: 0 },
    statusDistribution: [],
    monthlyTrends: [],
    successRate: 0,
    recentActivity: [],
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
      toast.error('Failed to load dashboard metrics.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'warning';
      case 'Picked Up': return 'info';
      case 'In Transit': return 'primary';
      case 'Out For Delivery': return 'secondary';
      case 'Delivered': return 'success';
      default: return 'default';
    }
  };

  const CHART_COLORS = ['#F59E0B', '#3B82F6', '#2563EB', '#8B5CF6', '#22C55E'];

  const statCards = [
    {
      title: 'Total Shipments',
      count: stats.summary.Total,
      icon: <MdPlaylistPlay size={32} />,
      bg: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
      color: '#FFFFFF',
    },
    {
      title: 'Pending',
      count: stats.summary.Pending,
      icon: <MdPendingActions size={32} />,
      bg: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
      color: '#FFFFFF',
    },
    {
      title: 'In Transit',
      count: (stats.summary['In Transit'] || 0) + (stats.summary['Picked Up'] || 0),
      icon: <MdLocalShipping size={32} />,
      bg: 'linear-gradient(135deg, #2563EB 0%, #1E40AF 100%)',
      color: '#FFFFFF',
    },
    {
      title: 'Out For Delivery',
      count: stats.summary['Out For Delivery'],
      icon: <MdDirectionsRun size={32} />,
      bg: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)',
      color: '#FFFFFF',
    },
    {
      title: 'Delivered',
      count: stats.summary.Delivered,
      icon: <MdDoneAll size={32} />,
      bg: 'linear-gradient(135deg, #22C55E 0%, #15803D 100%)',
      color: '#FFFFFF',
    },
  ];

  if (loading) {
    return (
      <Box sx={{ py: 2 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 4, fontFamily: 'Outfit' }}>
          Dashboard Loading...
        </Typography>
        <CardSkeleton />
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
      {/* Top Welcome Title */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              fontFamily: 'Outfit',
              color: 'text.primary',
              letterSpacing: '-0.5px',
            }}
          >
            Logistics Overview
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Real-time status updates and shipping performance analytics.
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<MdLocalShipping />}
          onClick={() => {
            requestAuth(() => {
              navigate('/add-shipment');
            });
          }}
          sx={{
            bgcolor: '#2563EB',
            '&:hover': { bgcolor: '#1D4ED8' },
            boxShadow: '0 4px 10px rgba(37, 99, 235, 0.3)',
          }}
        >
          Create Shipment
        </Button>
      </Box>

      {/* KPI Cards Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {statCards.map((card, idx) => (
          <Grid item xs={12} sm={6} md={2.4} key={idx}>
            <Card
              component={motion.div}
              whileHover={{ y: -5, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}
              transition={{ duration: 0.2 }}
              sx={{
                background: theme.palette.mode === 'light' ? card.bg : undefined,
                bgcolor: theme.palette.mode === 'dark' ? 'background.paper' : undefined,
                color: theme.palette.mode === 'light' ? card.color : 'text.primary',
                borderLeft: theme.palette.mode === 'dark' ? `6px solid ${card.bg.split('#')[1]?.slice(0, 7) || '#2563EB'}` : 'none',
                height: '100%',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Subtle background decoration icon */}
              <Box
                sx={{
                  position: 'absolute',
                  right: -10,
                  bottom: -10,
                  opacity: 0.15,
                  transform: 'scale(2)',
                  color: 'inherit',
                }}
              >
                {card.icon}
              </Box>

              <CardContent sx={{ p: 2.5 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 650, textTransform: 'uppercase', fontSize: '0.725rem', letterSpacing: '0.5px', opacity: 0.85 }}>
                    {card.title}
                  </Typography>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 44,
                      height: 44,
                      borderRadius: 2,
                      bgcolor: 'rgba(255, 255, 255, 0.2)',
                      color: 'inherit',
                    }}
                  >
                    {card.icon}
                  </Box>
                </Box>
                <Typography variant="h3" sx={{ fontWeight: 800, mb: 0.5, fontFamily: 'Outfit' }}>
                  {card.count}
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.75, fontSize: '0.7rem' }}>
                  Updated live
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Charts Panel */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Monthly Shipments Bar Chart */}
        <Grid item xs={12} md={7}>
          <Card sx={{ height: '100%', p: 2 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontFamily: 'Outfit' }}>
                Monthly Shipments
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Historical volume trends over the past year.
              </Typography>

              <Box sx={{ width: '100%', height: 300 }}>
                {stats.monthlyTrends.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats.monthlyTrends} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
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
                      <Bar dataKey="count" fill="#2563EB" radius={[4, 4, 0, 0]} barSize={36} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <Box sx={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
                    <Typography color="text.secondary">No historical data available</Typography>
                  </Box>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Status Distribution Pie Chart */}
        <Grid item xs={12} md={5}>
          <Card sx={{ height: '100%', p: 2 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontFamily: 'Outfit' }}>
                Status Distribution
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Ratio breakdown of total active shipments.
              </Typography>

              <Box sx={{ width: '100%', height: 300, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                {stats.statusDistribution.some(s => s.value > 0) ? (
                  <Grid container alignItems="center">
                    <Grid item xs={12} sm={7} sx={{ height: 230 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={stats.statusDistribution.filter(s => s.value > 0)}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={3}
                            dataKey="value"
                          >
                            {stats.statusDistribution.filter(s => s.value > 0).map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                            ))}
                          </Pie>
                          <ChartTooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </Grid>
                    <Grid item xs={12} sm={5}>
                      <Box sx={{ pl: 2, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                        {stats.statusDistribution.filter(s => s.value > 0).map((entry, index) => (
                          <Box key={entry.name} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: CHART_COLORS[index % CHART_COLORS.length] }} />
                            <Typography variant="body2" sx={{ fontSize: '0.8rem', fontWeight: 550 }}>
                              {entry.name}: {entry.value}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </Grid>
                  </Grid>
                ) : (
                  <Box sx={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
                    <Typography color="text.secondary">No active shipments in records</Typography>
                  </Box>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Statistics Section and Recent activity table */}
      <Grid container spacing={3}>
        {/* Statistics Recap & Success Rate */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%', p: 2 }}>
            <CardContent sx={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontFamily: 'Outfit' }}>
                  Delivery Efficiency
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
                  Overview of shipping completion performance indices.
                </Typography>
              </Box>

              <Box sx={{ textAlign: 'center', my: 2 }}>
                <Typography variant="h2" sx={{ fontWeight: 850, color: '#22C55E', fontFamily: 'Outfit', mb: 1 }}>
                  {stats.successRate}%
                </Typography>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                  Completion Ratio
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ px: 2, mt: 1 }}>
                  {stats.summary.Delivered} of {stats.summary.Total} total registered shipments completed delivery cycles.
                </Typography>
              </Box>

              <Box sx={{ mt: 3, pt: 3, borderTop: `1px solid ${theme.palette.divider}`, display: 'flex', justifyContent: 'space-around' }}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {stats.summary.Total}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">Total</Typography>
                </Box>
                <Box sx={{ borderRight: `1px solid ${theme.palette.divider}` }} />
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#F59E0B' }}>
                    {stats.summary.Pending}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">Pending</Typography>
                </Box>
                <Box sx={{ borderRight: `1px solid ${theme.palette.divider}` }} />
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#2563EB' }}>
                    {stats.summary.Delivered}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">Success</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Shipments Activity */}
        <Grid item xs={12} md={8}>
          <Card sx={{ height: '100%', p: 2 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, fontFamily: 'Outfit' }}>
                    Recent Shipments
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Latest five registered deliveries on the system.
                  </Typography>
                </Box>
                <Button
                  component={Link}
                  to="/shipments"
                  endIcon={<MdArrowForward />}
                  size="small"
                  sx={{ color: '#2563EB', fontWeight: 600 }}
                >
                  View All
                </Button>
              </Box>

              <TableContainer component={Paper} elevation={0} sx={{ border: `1px solid ${theme.palette.divider}`, borderRadius: 2 }}>
                <Table sx={{ minWidth: 500 }} aria-label="recent shipments table">
                  <TableHead sx={{ bgcolor: theme.palette.mode === 'light' ? '#F8FAFC' : '#1F2937' }}>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 650, fontSize: '0.75rem', textTransform: 'uppercase' }}>Tracking ID</TableCell>
                      <TableCell sx={{ fontWeight: 650, fontSize: '0.75rem', textTransform: 'uppercase' }}>Recipient</TableCell>
                      <TableCell sx={{ fontWeight: 650, fontSize: '0.75rem', textTransform: 'uppercase' }}>Shipment Date</TableCell>
                      <TableCell sx={{ fontWeight: 650, fontSize: '0.75rem', textTransform: 'uppercase' }}>Status</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 650, fontSize: '0.75rem', textTransform: 'uppercase' }}>Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {stats.recentActivity.length > 0 ? (
                      stats.recentActivity.map((row) => (
                        <TableRow key={row.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                          <TableCell component="th" scope="row" sx={{ fontWeight: 600, color: '#2563EB', fontSize: '0.85rem' }}>
                            {row.tracking_id}
                          </TableCell>
                          <TableCell sx={{ fontSize: '0.85rem' }}>
                            <Box sx={{ fontWeight: 650 }}>{row.receiver_name}</Box>
                            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontSize: '0.7rem' }}>
                              {row.receiver_address.length > 30 ? `${row.receiver_address.slice(0, 30)}...` : row.receiver_address}
                            </Typography>
                          </TableCell>
                          <TableCell sx={{ fontSize: '0.85rem', color: 'text.secondary' }}>
                            {new Date(row.shipment_date).toLocaleDateString('en-US', { dateStyle: 'medium' })}
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={row.delivery_status}
                              color={getStatusColor(row.delivery_status)}
                              size="small"
                              sx={{ fontWeight: 600, fontSize: '0.725rem', height: 22 }}
                            />
                          </TableCell>
                          <TableCell align="center">
                            <Tooltip title="Track package">
                              <IconButton
                                size="small"
                                onClick={() => navigate(`/track?id=${row.tracking_id}`)}
                                sx={{ color: '#2563EB' }}
                              >
                                <MdRemoveRedEye size={18} />
                              </IconButton>
                            </Tooltip>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                          <Typography color="text.secondary" variant="body2">No shipments recorded</Typography>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
