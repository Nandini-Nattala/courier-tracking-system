import { Box, Typography, Paper, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import {
  MdCheckCircle,
  MdRadioButtonUnchecked,
  MdAssignment,
  MdCameraAlt,
  MdLocalShipping,
  MdHome,
  MdDoneAll,
} from 'react-icons/md';

const Timeline = ({ currentStatus, date }) => {
  const theme = useTheme();

  const statuses = [
    { label: 'Shipment Created', status: 'Pending', icon: <MdAssignment size={20} />, desc: 'Order details recorded. Ready for collection.' },
    { label: 'Picked Up', status: 'Picked Up', icon: <MdCameraAlt size={20} />, desc: 'Package scanned and collected by courier agent.' },
    { label: 'In Transit', status: 'In Transit', icon: <MdLocalShipping size={20} />, desc: 'Package is on the way to the delivery hub.' },
    { label: 'Out For Delivery', status: 'Out For Delivery', icon: <MdHome size={20} />, desc: 'Out for delivery with the local courier driver.' },
    { label: 'Delivered', status: 'Delivered', icon: <MdDoneAll size={20} />, desc: 'Package successfully delivered and signed for.' },
  ];

  const getStatusIndex = (status) => {
    switch (status) {
      case 'Pending': return 0;
      case 'Picked Up': return 1;
      case 'In Transit': return 2;
      case 'Out For Delivery': return 3;
      case 'Delivered': return 4;
      default: return 0;
    }
  };

  const currentIndex = getStatusIndex(currentStatus);

  return (
    <Box sx={{ py: 3, px: { xs: 1, sm: 3 } }}>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 700, mb: 4, fontFamily: 'Outfit' }}>
        Live Shipment Timeline
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {/* Continuous background progress line */}
        <Box
          sx={{
            position: 'absolute',
            left: 20,
            top: 24,
            bottom: 24,
            width: 3,
            bgcolor: theme.palette.mode === 'light' ? '#E2E8F0' : '#1F2937',
            zIndex: 1,
          }}
        />

        {/* Animated active progress line */}
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: `${(currentIndex / 4) * 100}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            left: 20,
            top: 24,
            width: 3,
            backgroundColor: '#22C55E',
            zIndex: 2,
            originY: 0,
          }}
        />

        {/* Timeline items */}
        {statuses.map((step, idx) => {
          const isCompleted = idx <= currentIndex;
          const isActive = idx === currentIndex;
          const isFuture = idx > currentIndex;

          let iconColor = theme.palette.text.disabled;
          let textColor = 'text.secondary';
          let iconBorder = theme.palette.mode === 'light' ? '#E2E8F0' : '#1F2937';
          let bgBox = theme.palette.mode === 'light' ? '#F8FAFC' : '#1F2937';

          if (isActive) {
            iconColor = '#FFFFFF';
            textColor = 'text.primary';
            iconBorder = '#2563EB';
            bgBox = theme.palette.mode === 'light' ? 'rgba(37, 99, 235, 0.04)' : 'rgba(59, 130, 246, 0.15)';
          } else if (isCompleted) {
            iconColor = '#22C55E';
            textColor = 'text.primary';
            iconBorder = '#22C55E';
          }

          return (
            <Box
              key={step.status}
              component={motion.div}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.15, duration: 0.4 }}
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                mb: idx === statuses.length - 1 ? 0 : 4,
                position: 'relative',
                zIndex: 3,
              }}
            >
              {/* Timeline marker */}
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: '50%',
                  bgcolor: isActive ? '#2563EB' : isCompleted ? 'rgba(34, 197, 94, 0.1)' : theme.palette.background.paper,
                  border: `3px solid ${iconBorder}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: isActive ? '#FFFFFF' : iconColor,
                  mr: 3,
                  flexShrink: 0,
                  boxShadow: isActive ? '0 0 12px rgba(37, 99, 235, 0.4)' : 'none',
                  transition: 'all 0.3s ease',
                }}
              >
                {isActive ? step.icon : isCompleted ? <MdCheckCircle size={24} /> : <MdRadioButtonUnchecked size={20} />}
              </Box>

              {/* Status details card */}
              <Paper
                elevation={0}
                sx={{
                  p: 2.5,
                  flexGrow: 1,
                  bgcolor: bgBox,
                  border: isActive
                    ? '1px solid rgba(37, 99, 235, 0.25)'
                    : `1px solid ${theme.palette.divider}`,
                  borderRadius: 2,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: theme.palette.mode === 'light' 
                      ? '0 4px 12px rgba(0,0,0,0.05)' 
                      : '0 4px 12px rgba(0,0,0,0.2)',
                  },
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', sm: 'row' },
                    justifyContent: 'space-between',
                    alignItems: { xs: 'flex-start', sm: 'center' },
                    mb: 1,
                    gap: 1,
                  }}
                >
                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontWeight: isActive ? 700 : 600,
                      color: isActive ? '#2563EB' : textColor,
                    }}
                  >
                    {step.label}
                  </Typography>
                  {isCompleted && (
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 550 }}>
                      {isActive
                        ? 'Updated Just Now'
                        : date
                          ? new Date(date).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })
                          : 'Processed'}
                    </Typography>
                  )}
                </Box>
                <Typography variant="body2" color="text.secondary">
                  {step.desc}
                </Typography>
              </Paper>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default Timeline;
