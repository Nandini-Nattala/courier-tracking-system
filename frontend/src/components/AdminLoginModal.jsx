import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  Checkbox,
  FormControlLabel,
  InputAdornment,
  CircularProgress,
  useTheme,
} from '@mui/material';
import { MdPerson, MdLock, MdLocalShipping } from 'react-icons/md';
import { toast } from 'react-toastify';
import { shipmentService } from '../services/api';

const AdminLoginModal = ({ open, onClose, onSuccess }) => {
  const theme = useTheme();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Reset inputs when opened
  useEffect(() => {
    if (open) {
      setUsername('');
      setPassword('');
      setErrors({});
      setLoading(false);
    }
  }, [open]);

  const validate = () => {
    const temp = {};
    if (!username.trim()) temp.username = 'Username is required.';
    if (!password) temp.password = 'Password is required.';
    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleLogin = async (e) => {
    if (e) e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      const res = await shipmentService.login(username.trim(), password);

      if (res.success) {
        toast.success('Login Successful');
        localStorage.setItem('admin_token', res.token);
        localStorage.setItem('admin_user', JSON.stringify(res.user));
        
        onClose();
        if (onSuccess) {
          onSuccess(res.user);
        }
      }
    } catch (error) {
      console.error(error);
      const msg = error.response?.data?.message || 'Invalid Credentials';
      toast.error(msg);
      setErrors({ form: msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={loading ? undefined : onClose}
      maxWidth="xs"
      fullWidth
      sx={{
        '& .MuiDialog-paper': {
          borderRadius: 3,
          p: 1.5,
          background: theme.palette.mode === 'light' 
            ? 'rgba(255, 255, 255, 0.85)' 
            : 'rgba(17, 24, 39, 0.85)',
          backdropFilter: 'blur(16px)',
          border: theme.palette.mode === 'light'
            ? '1px solid rgba(226, 232, 240, 0.8)'
            : '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: theme.palette.mode === 'light'
            ? '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
            : '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2)',
        },
        '& .MuiBackdrop-root': {
          backdropFilter: 'blur(4px)',
        }
      }}
    >
      {/* Logistics Branding Logo */}
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 2, mb: 1 }}>
        <Box
          sx={{
            width: 56,
            height: 56,
            borderRadius: '50%',
            bgcolor: 'primary.main',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mb: 1.5,
            boxShadow: '0 8px 16px rgba(37, 99, 235, 0.25)',
          }}
        >
          <MdLocalShipping size={28} />
        </Box>
        <Typography variant="h5" sx={{ fontWeight: 800, fontFamily: 'Outfit', color: 'text.primary' }}>
          Admin Login Required
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ textAlign: 'center', mt: 0.5, px: 2 }}>
          You must be logged in as an administrator to create, update, or delete courier shipments.
        </Typography>
      </Box>

      {/* Login Credentials Inputs */}
      <DialogContent sx={{ pb: 1, pt: 2 }}>
        <Box component="form" onSubmit={handleLogin} noValidate>
          <TextField
            autoFocus
            fullWidth
            margin="dense"
            label="Admin Username"
            name="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            error={!!errors.username}
            helperText={errors.username}
            disabled={loading}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <MdPerson size={20} style={{ color: theme.palette.text.secondary }} />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            margin="dense"
            label="Admin Password"
            name="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={!!errors.password}
            helperText={errors.password}
            disabled={loading}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <MdLock size={20} style={{ color: theme.palette.text.secondary }} />
                </InputAdornment>
              ),
            }}
          />

          {/* Remember me option */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1.5 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  color="primary"
                  size="small"
                />
              }
              label={
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
                  Remember Me
                </Typography>
              }
            />
          </Box>
        </Box>
      </DialogContent>

      {/* Cancel and Login Actions */}
      <DialogActions sx={{ px: 3, pb: 2, pt: 1, gap: 1.5 }}>
        <Button
          variant="outlined"
          color="inherit"
          onClick={onClose}
          disabled={loading}
          sx={{ borderRadius: 2, flex: 1 }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleLogin}
          disabled={loading}
          sx={{
            borderRadius: 2,
            flex: 1,
            bgcolor: '#2563EB',
            '&:hover': { bgcolor: '#1D4ED8' },
            boxShadow: '0 4px 10px rgba(37, 99, 235, 0.25)',
          }}
        >
          {loading ? <CircularProgress size={22} color="inherit" /> : 'Log In'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AdminLoginModal;
