import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
  useTheme,
} from '@mui/material';
import {
  MdDashboard,
  MdAddCircle,
  MdLocalShipping,
  MdLocationOn,
  MdTrendingUp,
} from 'react-icons/md';

const Sidebar = ({
  drawerWidth,
  mobileOpen,
  handleDrawerToggle,
  isMobile,
  mode,
  isAuthenticated,
  requestAuth,
}) => {
  const theme = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { text: 'Dashboard', path: '/', icon: <MdDashboard size={22} /> },
    { text: 'Add Shipment', path: '/add-shipment', icon: <MdAddCircle size={22} /> },
    { text: 'Shipments', path: '/shipments', icon: <MdLocalShipping size={22} /> },
    { text: 'Track Package', path: '/track', icon: <MdLocationOn size={22} /> },
    { text: 'Analytics', path: '/analytics', icon: <MdTrendingUp size={22} /> },
  ];

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Brand Header */}
      <Box
        sx={{
          height: 64,
          display: 'flex',
          alignItems: 'center',
          px: 3,
          gap: 1.5,
          background: mode === 'light' 
            ? 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)'
            : 'linear-gradient(135deg, #111827 0%, #1F2937 100%)',
          color: '#FFFFFF',
        }}
      >
        <MdLocalShipping size={28} style={{ color: '#3B82F6' }} />
        <Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
              letterSpacing: '0.5px',
              fontFamily: 'Outfit',
              lineHeight: 1.2,
            }}
          >
            LogiSaaS
          </Typography>
          <Typography
            variant="caption"
            sx={{
              opacity: 0.6,
              fontSize: '0.65rem',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              fontWeight: 600,
            }}
          >
            Portal
          </Typography>
        </Box>
      </Box>

      <Divider />

      {/* Nav List */}
      <List sx={{ px: 2, py: 3, flexGrow: 1 }}>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;

          const handleItemClick = (e) => {
            if (isMobile) {
              handleDrawerToggle();
            }

            if (item.path === '/add-shipment') {
              e.preventDefault();
              requestAuth(() => {
                navigate('/add-shipment');
              });
            }
          };

          return (
            <ListItem key={item.text} disablePadding sx={{ mb: 1.5 }}>
              <ListItemButton
                component={item.path === '/add-shipment' ? 'div' : NavLink}
                to={item.path === '/add-shipment' ? undefined : item.path}
                onClick={handleItemClick}
                sx={{
                  borderRadius: 2,
                  px: 2,
                  py: 1.2,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  backgroundColor: isActive
                    ? theme.palette.mode === 'light'
                      ? 'rgba(37, 99, 235, 0.08)'
                      : 'rgba(59, 130, 246, 0.15)'
                    : 'transparent',
                  color: isActive
                    ? '#2563EB'
                    : theme.palette.text.secondary,
                  borderLeft: isActive ? '4px solid #2563EB' : '4px solid transparent',
                  '&:hover': {
                    backgroundColor: theme.palette.mode === 'light'
                      ? 'rgba(37, 99, 235, 0.04)'
                      : 'rgba(255, 255, 255, 0.02)',
                    color: isActive ? '#2563EB' : theme.palette.text.primary,
                    '& .MuiListItemIcon-root': {
                      color: isActive ? '#2563EB' : theme.palette.text.primary,
                      transform: 'translateX(3px)',
                    },
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 40,
                    color: isActive ? '#2563EB' : theme.palette.text.secondary,
                    transition: 'all 0.2s ease',
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  primaryTypographyProps={{
                    fontSize: '0.9rem',
                    fontWeight: isActive ? 600 : 500,
                    letterSpacing: '0.2px',
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Divider />

      {/* Sidebar Footer info */}
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontSize: '0.725rem' }}>
         
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontSize: '0.65rem', mt: 0.5 }}>
          
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Box
      component="nav"
      sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
    >
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }} // Better mobile performance
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
            bgcolor: 'background.paper',
            borderRight: `1px solid ${theme.palette.divider}`,
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
            bgcolor: 'background.paper',
            borderRight: `1px solid ${theme.palette.divider}`,
          },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
};

export default Sidebar;
