import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Grid,
  Chip,
  Divider,
  Paper,
  useTheme,
} from '@mui/material';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import {
  MdSearch,
  MdLocalShipping,
  MdLocationOn,
  MdDateRange,
  MdPerson,
} from 'react-icons/md';
import { shipmentService } from '../services/api';
import Timeline from '../components/Timeline';
import { TableSkeleton } from '../components/SkeletonLoader';

const TrackPackage = () => {
  const theme = useTheme();
  const [searchParams, setSearchParams] = useSearchParams();
  const queryId = searchParams.get('id') || '';

  // Page States
  const [trackingId, setTrackingId] = useState(queryId);
  const [shipment, setShipment] = useState(null);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    if (queryId) {
      setTrackingId(queryId);
      handleTrack(queryId);
    }
  }, [queryId]);

  const handleTrackSubmit = (e) => {
    e.preventDefault();
    if (!trackingId.trim()) {
      toast.warning('Please enter a tracking ID.');
      return;
    }
    setSearchParams({ id: trackingId.trim() });
  };

  const handleTrack = async (idToSearch) => {
    try {
      setLoading(true);
      setHasSearched(true);
      const res = await shipmentService.getShipment(idToSearch);
      if (res.success) {
        setShipment(res.data);
      } else {
        setShipment(null);
      }
    } catch (error) {
      console.error(error);
      setShipment(null);
      toast.error(error.response?.data?.message || 'Package not found.');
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

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      sx={{ maxWidth: 1000, mx: 'auto' }}
    >
      {/* Title & Header */}
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 850, fontFamily: 'Outfit', mb: 1 }}>
          Track Shipment
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Enter your unique tracking code below to trace your package location and lifecycle details.
        </Typography>
      </Box>

      {/* Tracker Search Console */}
      <Paper
        elevation={0}
        component="form"
        onSubmit={handleTrackSubmit}
        sx={{
          p: 3,
          mb: 4,
          borderRadius: 3,
          border: `1px solid ${theme.palette.divider}`,
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 2,
          alignItems: 'center',
          boxShadow: theme.palette.mode === 'light'
            ? '0 4px 12px rgba(0,0,0,0.03)'
            : '0 4px 12px rgba(0,0,0,0.15)',
        }}
      >
        <TextField
          fullWidth
          label="Enter Tracking ID (e.g. TRK-XXXXXX-XXXX)"
          value={trackingId}
          onChange={(e) => setTrackingId(e.target.value)}
          placeholder="TRK-"
          InputProps={{
            startAdornment: <MdSearch size={22} style={{ marginRight: '8px', opacity: 0.5 }} />,
          }}
        />
        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={loading}
          sx={{
            minWidth: { xs: '100%', sm: 160 },
            height: 56,
            borderRadius: 2,
            bgcolor: '#2563EB',
            '&:hover': { bgcolor: '#1D4ED8' },
            boxShadow: '0 4px 10px rgba(37, 99, 235, 0.3)',
          }}
        >
          {loading ? 'Searching...' : 'Track Package'}
        </Button>
      </Paper>

      {/* Loading & Results Screen */}
      {loading ? (
        <TableSkeleton rows={4} />
      ) : shipment ? (
        <Grid container spacing={3}>
          {/* Timeline Tracking Flow */}
          <Grid item xs={12} md={7}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Timeline currentStatus={shipment.delivery_status} date={shipment.updated_at} />
              </CardContent>
            </Card>
          </Grid>

          {/* Shipment Meta Details */}
          <Grid item xs={12} md={5}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, fontFamily: 'Outfit', mb: 3 }}>
                  Package Summary
                </Typography>

                {/* Status Badge Row */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="body2" color="text.secondary">Current Status</Typography>
                  <Chip
                    label={shipment.delivery_status}
                    color={getStatusColor(shipment.delivery_status)}
                    sx={{ fontWeight: 700 }}
                  />
                </Box>

                <Divider sx={{ mb: 2.5 }} />

                {/* Details list */}
                <Grid container spacing={2.5}>
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <MdLocalShipping size={22} style={{ color: theme.palette.primary.main }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textTransform: 'uppercase', fontSize: '0.65rem', fontWeight: 600 }}>
                          Tracking ID
                        </Typography>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                          {shipment.tracking_id}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>

                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <MdDateRange size={22} style={{ color: theme.palette.primary.main }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textTransform: 'uppercase', fontSize: '0.65rem', fontWeight: 600 }}>
                          Shipment Date
                        </Typography>
                        <Typography variant="subtitle2" sx={{ fontWeight: 650 }}>
                          {new Date(shipment.shipment_date).toLocaleDateString('en-US', { dateStyle: 'long' })}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>

                  <Grid item xs={12}>
                    <Divider />
                  </Grid>

                  {/* Sender Details */}
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                      <MdPerson size={22} style={{ color: theme.palette.text.secondary }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textTransform: 'uppercase', fontSize: '0.65rem', fontWeight: 600 }}>
                          Sender
                        </Typography>
                        <Typography variant="subtitle2" sx={{ fontWeight: 650 }}>
                          {shipment.sender_name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {shipment.sender_address}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>

                  {/* Receiver Details */}
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                      <MdLocationOn size={22} style={{ color: theme.palette.text.secondary }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textTransform: 'uppercase', fontSize: '0.65rem', fontWeight: 600 }}>
                          Recipient
                        </Typography>
                        <Typography variant="subtitle2" sx={{ fontWeight: 650 }}>
                          {shipment.receiver_name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {shipment.receiver_address}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      ) : hasSearched ? (
        // Empty State / NotFound Illustration
        <Paper
          elevation={0}
          sx={{
            p: 6,
            textAlign: 'center',
            borderRadius: 3,
            border: `1px dashed ${theme.palette.divider}`,
            bgcolor: 'transparent',
          }}
        >
          <Box sx={{ mb: 2, display: 'inline-flex', p: 2, bgcolor: 'rgba(239, 68, 68, 0.08)', borderRadius: '50%' }}>
            <MdLocalShipping size={48} style={{ color: theme.palette.error.main }} />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontFamily: 'Outfit' }}>
            No Package Found
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 400, mx: 'auto' }}>
            We couldn't locate shipment {queryId ? <strong>{queryId}</strong> : 'with the provided code'}. Check your receipt or contact the logistics dispatch desk.
          </Typography>
        </Paper>
      ) : (
        // Initial Page State (waiting for inputs)
        <Paper
          elevation={0}
          sx={{
            p: 8,
            textAlign: 'center',
            borderRadius: 3,
            border: `1px dashed ${theme.palette.divider}`,
            bgcolor: 'transparent',
          }}
        >
          <MdLocalShipping size={56} style={{ color: theme.palette.primary.main, opacity: 0.5, marginBottom: '16px' }} />
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontFamily: 'Outfit' }}>
            Awaiting Tracking Code
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Enter a tracking number above to trace the shipment pipeline.
          </Typography>
        </Paper>
      )}
    </Box>
  );
};

export default TrackPackage;
