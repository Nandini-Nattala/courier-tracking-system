import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  IconButton,
  InputBase,
  Badge,
  Box,
  Avatar,
  Tooltip,
  Typography,
  Button,
  useTheme,
} from '@mui/material';
import {
  MdMenu,
  MdSearch,
  MdNotifications,
  MdWbSunny,
  MdNightsStay,
  MdExitToApp,
  MdLockOpen,
} from 'react-icons/md';

const Navbar = ({
  handleDrawerToggle,
  isMobile,
  mode,
  toggleColorMode,
  isAuthenticated,
  requestAuth,
  logout,
  adminUser,
}) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [searchVal, setSearchVal] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/track?id=${searchVal.trim()}`);
      setSearchVal('');
    }
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        width: { md: `calc(100% - 260px)` }, // Adjust based on sidebar drawer width
        ml: { md: '260px' },
        bgcolor: 'background.paper',
        color: 'text.primary',
        transition: 'all 0.2s ease',
        zIndex: theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', minHeight: 64 }}>
        {/* Toggle Left Sidebar on Mobile */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {isMobile && (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 1 }}
            >
              <MdMenu />
            </IconButton>
          )}

          {/* Quick Tracking Search Bar */}
          <Box
            component="form"
            onSubmit={handleSearchSubmit}
            sx={{
              display: 'flex',
              alignItems: 'center',
              bgcolor: theme.palette.mode === 'light' ? '#F1F5F9' : '#1F2937',
              borderRadius: 2,
              px: 1.5,
              py: 0.5,
              width: { xs: 180, sm: 280, md: 320 },
              transition: 'all 0.2s ease',
              border: `1px solid ${theme.palette.divider}`,
              '&:focus-within': {
                borderColor: '#2563EB',
                boxShadow: '0 0 0 2px rgba(37, 99, 235, 0.15)',
              },
            }}
          >
            <MdSearch size={20} style={{ color: theme.palette.text.secondary }} />
            <InputBase
              placeholder="Track Package (Enter Tracking ID)..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              sx={{
                ml: 1,
                flex: 1,
                fontSize: '0.825rem',
                color: 'text.primary',
                '& input::placeholder': {
                  opacity: 0.8,
                },
              }}
            />
          </Box>
        </Box>

        {/* Action Controls */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, sm: 1.5 } }}>
          {/* Theme mode toggler */}
          <Tooltip title={`Toggle ${mode === 'light' ? 'Dark' : 'Light'} Mode`}>
            <IconButton onClick={toggleColorMode} color="inherit" sx={{ transition: 'all 0.2s' }}>
              {mode === 'light' ? <MdNightsStay size={22} /> : <MdWbSunny size={22} style={{ color: '#FBBF24' }} />}
            </IconButton>
          </Tooltip>

          {/* Simulated Notification center */}
          <Tooltip title="Notifications">
            <IconButton color="inherit">
              <Badge badgeContent={3} color="error" sx={{ '& .MuiBadge-badge': { fontSize: '0.65rem', height: 16, minWidth: 16 } }}>
                <MdNotifications size={22} />
              </Badge>
            </IconButton>
          </Tooltip>

          {/* Admin Login / Profile Info */}
          {isAuthenticated ? (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: 1 }}>
              <Avatar
                sx={{
                  width: 36,
                  height: 36,
                  bgcolor: '#2563EB',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  border: '2px solid rgba(37, 99, 235, 0.2)',
                }}
              >
                {adminUser?.username?.slice(0, 2).toUpperCase() || 'AD'}
              </Avatar>
              {!isMobile && (
                <Box sx={{ textAlign: 'left', lineHeight: 1 }}>
                  <Typography variant="body2" sx={{ fontWeight: 650 }}>
                    {adminUser?.username || 'Admin'}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem' }}>
                    Administrator
                  </Typography>
                </Box>
              )}
              <Tooltip title="Log Out">
                <IconButton onClick={logout} color="inherit" sx={{ ml: 0.5 }}>
                  <MdExitToApp size={22} style={{ color: theme.palette.error.main }} />
                </IconButton>
              </Tooltip>
            </Box>
          ) : (
            <Button
              variant="outlined"
              size="small"
              onClick={() => requestAuth()}
              startIcon={<MdLockOpen />}
              sx={{
                borderRadius: 2,
                fontSize: '0.8rem',
                fontWeight: 600,
                borderColor: '#2563EB',
                color: '#2563EB',
                '&:hover': {
                  borderColor: '#1D4ED8',
                  bgcolor: 'rgba(37, 99, 235, 0.04)',
                },
              }}
            >
              Admin Login
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
