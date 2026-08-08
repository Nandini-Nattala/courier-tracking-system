import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Box, useTheme, useMediaQuery } from '@mui/material';
import { toast } from 'react-toastify';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import AdminLoginModal from '../components/AdminLoginModal';

const drawerWidth = 260;

const DashboardLayout = ({ mode, toggleColorMode }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);

  // Authentication State
  const [token, setToken] = useState(() => localStorage.getItem('admin_token'));
  const [adminUser, setAdminUser] = useState(() => {
    const saved = localStorage.getItem('admin_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [authCallback, setAuthCallback] = useState(null);

  // Sync state on load or change
  useEffect(() => {
    const handleSessionExpired = () => {
      setToken(null);
      setAdminUser(null);
      toast.warning('Session Expired. Please log in again.');
    };

    window.addEventListener('admin-session-expired', handleSessionExpired);
    return () => {
      window.removeEventListener('admin-session-expired', handleSessionExpired);
    };
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  // Auth interceptor wrapper for pages
  const requestAuth = (onSuccess) => {
    const currentToken = localStorage.getItem('admin_token');
    if (currentToken) {
      if (onSuccess) onSuccess();
    } else {
      setAuthCallback(() => onSuccess);
      setLoginModalOpen(true);
    }
  };

  // Logout action
  const logout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    setToken(null);
    setAdminUser(null);
    toast.success('Logout Successful');
  };

  const handleLoginSuccess = (user) => {
    setAdminUser(user);
    setToken(localStorage.getItem('admin_token'));
    if (authCallback) {
      authCallback(user);
      setAuthCallback(null);
    }
  };

  const isAuthenticated = !!token;

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Sidebar Navigation */}
      <Sidebar
        drawerWidth={drawerWidth}
        mobileOpen={mobileOpen}
        handleDrawerToggle={handleDrawerToggle}
        isMobile={isMobile}
        mode={mode}
        toggleColorMode={toggleColorMode}
        isAuthenticated={isAuthenticated}
        requestAuth={requestAuth}
      />

      {/* Main Content Area */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 3, md: 4 },
          width: { md: `calc(100% - ${drawerWidth}px)` },
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          transition: 'padding 0.2s ease',
        }}
      >
        {/* Navbar */}
        <Navbar
          handleDrawerToggle={handleDrawerToggle}
          isMobile={isMobile}
          mode={mode}
          toggleColorMode={toggleColorMode}
          isAuthenticated={isAuthenticated}
          requestAuth={requestAuth}
          logout={logout}
          adminUser={adminUser}
        />

        {/* Dynamic Route Pages with Shared Context */}
        <Box sx={{ flexGrow: 1, mt: { xs: 9, sm: 10 } }}>
          <Outlet context={{ isAuthenticated, requestAuth, logout, adminUser }} />
        </Box>
      </Box>

      {/* Reusable Login Modal overlay */}
      <AdminLoginModal
        open={loginModalOpen}
        onClose={() => {
          setLoginModalOpen(false);
          setAuthCallback(null);
        }}
        onSuccess={handleLoginSuccess}
      />
    </Box>
  );
};

export default DashboardLayout;
