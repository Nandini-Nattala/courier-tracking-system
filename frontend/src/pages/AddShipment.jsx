import { useState, useEffect } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Grid,
  Button,
  MenuItem,
  InputAdornment,
  IconButton,
  Tooltip,
  Paper,
  useTheme,
} from '@mui/material';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import {
  MdLocalShipping,
  MdPerson,
  MdLocationOn,
  MdDateRange,
  MdAutorenew,
  MdAssignmentTurnedIn,
  MdArrowBack,
} from 'react-icons/md';
import { shipmentService } from '../services/api';

const AddShipment = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { isAuthenticated, requestAuth } = useOutletContext();

  useEffect(() => {
    if (!isAuthenticated) {
      requestAuth(() => {
        // Logged in successfully
      });
    }
  }, [isAuthenticated]);

  const [formData, setFormData] = useState({
    tracking_id: '',
    sender_name: '',
    sender_address: '',
    receiver_name: '',
    receiver_address: '',
    shipment_date: new Date().toISOString().split('T')[0], // YYYY-MM-DD
    delivery_status: 'Pending',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Auto-generate helper
  const handleAutoGenerateId = () => {
    const prefix = 'TRK';
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(1000 + Math.random() * 9000);
    const generatedId = `${prefix}-${timestamp}-${random}`;
    
    setFormData((prev) => ({ ...prev, tracking_id: generatedId }));
    // Clear validation error for tracking_id if it existed
    if (errors.tracking_id) {
      setErrors((prev) => ({ ...prev, tracking_id: '' }));
    }
    toast.info('Tracking ID generated automatically.');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error on type
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.sender_name.trim()) tempErrors.sender_name = 'Sender Name is required.';
    if (!formData.sender_address.trim()) tempErrors.sender_address = 'Sender Address is required.';
    if (!formData.receiver_name.trim()) tempErrors.receiver_name = 'Receiver Name is required.';
    if (!formData.receiver_address.trim()) tempErrors.receiver_address = 'Receiver Address is required.';
    if (!formData.shipment_date) tempErrors.shipment_date = 'Shipment Date is required.';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.warning('Please resolve form validation alerts.');
      return;
    }

    try {
      setSubmitting(true);
      const res = await shipmentService.createShipment(formData);
      if (res.success) {
        toast.success(`Shipment ${res.data.tracking_id} successfully created!`);
        navigate('/shipments');
      }
    } catch (error) {
      console.error(error);
      const errorMsg = error.response?.data?.message || 'Error occurred while creating shipment.';
      toast.error(errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  const statusList = [
    { value: 'Pending', label: 'Pending / Created' },
    { value: 'Picked Up', label: 'Picked Up' },
    { value: 'In Transit', label: 'In Transit' },
    { value: 'Out For Delivery', label: 'Out For Delivery' },
    { value: 'Delivered', label: 'Delivered' },
  ];

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      sx={{ maxWidth: 900, mx: 'auto' }}
    >
      {/* Header */}
      <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
        <IconButton onClick={() => navigate(-1)} color="inherit">
          <MdArrowBack size={20} />
        </IconButton>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, fontFamily: 'Outfit' }}>
            Register New Shipment
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Fill out sender, receiver, and parcel properties to launch tracking.
          </Typography>
        </Box>
      </Box>

      {/* Main Form Body */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, sm: 4 },
          borderRadius: 3,
          border: `1px solid ${theme.palette.divider}`,
          boxShadow: theme.palette.mode === 'light'
            ? '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)'
            : '0 4px 6px -1px rgba(0, 0, 0, 0.2), 0 2px 4px -1px rgba(0, 0, 0, 0.1)',
        }}
      >
        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Grid container spacing={3}>
            {/* Shipment Identifiers Section */}
            <Grid item xs={12}>
              <Typography variant="h6" sx={{ fontWeight: 700, fontFamily: 'Outfit', mb: 1, color: 'primary.main' }}>
                1. Shipment Details
              </Typography>
            </Grid>

            {/* Tracking ID */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                name="tracking_id"
                label="Tracking ID"
                placeholder="Leave blank to auto-generate"
                value={formData.tracking_id}
                onChange={handleInputChange}
                error={!!errors.tracking_id}
                helperText={errors.tracking_id}
                InputLabelProps={{ shrink: true }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <MdLocalShipping size={20} style={{ color: theme.palette.text.secondary }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <Tooltip title="Auto-generate tracking code">
                        <IconButton onClick={handleAutoGenerateId} edge="end" color="primary">
                          <MdAutorenew />
                        </IconButton>
                      </Tooltip>
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            {/* Status */}
            <Grid item xs={12} sm={6}>
              <TextField
                select
                fullWidth
                name="delivery_status"
                label="Initial Delivery Status"
                value={formData.delivery_status}
                onChange={handleInputChange}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <MdAssignmentTurnedIn size={20} style={{ color: theme.palette.text.secondary }} />
                    </InputAdornment>
                  ),
                }}
              >
                {statusList.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            {/* Date */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="date"
                name="shipment_date"
                label="Shipment Date"
                value={formData.shipment_date}
                onChange={handleInputChange}
                error={!!errors.shipment_date}
                helperText={errors.shipment_date}
                InputLabelProps={{ shrink: true }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <MdDateRange size={20} style={{ color: theme.palette.text.secondary }} />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            {/* Sender Section */}
            <Grid item xs={12} sx={{ mt: 1 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, fontFamily: 'Outfit', mb: 1, color: 'primary.main' }}>
                2. Sender Information
              </Typography>
            </Grid>

            {/* Sender Name */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                name="sender_name"
                label="Sender Name"
                value={formData.sender_name}
                onChange={handleInputChange}
                error={!!errors.sender_name}
                helperText={errors.sender_name}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <MdPerson size={20} style={{ color: theme.palette.text.secondary }} />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            {/* Sender Address */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                multiline
                rows={2}
                name="sender_address"
                label="Sender Address"
                value={formData.sender_address}
                onChange={handleInputChange}
                error={!!errors.sender_address}
                helperText={errors.sender_address}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ alignSelf: 'flex-start', marginTop: '8px' }}>
                      <MdLocationOn size={20} style={{ color: theme.palette.text.secondary }} />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            {/* Receiver Section */}
            <Grid item xs={12} sx={{ mt: 1 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, fontFamily: 'Outfit', mb: 1, color: 'primary.main' }}>
                3. Recipient Information
              </Typography>
            </Grid>

            {/* Receiver Name */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                name="receiver_name"
                label="Receiver Name"
                value={formData.receiver_name}
                onChange={handleInputChange}
                error={!!errors.receiver_name}
                helperText={errors.receiver_name}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <MdPerson size={20} style={{ color: theme.palette.text.secondary }} />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            {/* Receiver Address */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                multiline
                rows={2}
                name="receiver_address"
                label="Receiver Address"
                value={formData.receiver_address}
                onChange={handleInputChange}
                error={!!errors.receiver_address}
                helperText={errors.receiver_address}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" style={{ alignSelf: 'flex-start', marginTop: '8px' }}>
                      <MdLocationOn size={20} style={{ color: theme.palette.text.secondary }} />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            {/* Action Buttons */}
            <Grid item xs={12} sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
              <Button
                variant="outlined"
                color="inherit"
                onClick={() => navigate('/shipments')}
                sx={{ px: 3, borderRadius: 2 }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={submitting}
                sx={{
                  px: 4,
                  borderRadius: 2,
                  bgcolor: '#2563EB',
                  '&:hover': { bgcolor: '#1D4ED8' },
                  boxShadow: '0 4px 10px rgba(37, 99, 235, 0.3)',
                }}
              >
                {submitting ? 'Creating...' : 'Register Shipment'}
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Box>
  );
};

export default AddShipment;
