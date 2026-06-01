import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { getTheme } from './utils/theme';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import AddShipment from './pages/AddShipment';
import Shipments from './pages/Shipments';
import TrackPackage from './pages/TrackPackage';
import Analytics from './pages/Analytics';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  // Load mode from localStorage or default to light
  const [mode, setMode] = useState(() => {
    const savedMode = localStorage.getItem('theme_mode');
    return savedMode === 'dark' ? 'dark' : 'light';
  });

  const toggleColorMode = () => {
    setMode((prevMode) => {
      const nextMode = prevMode === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme_mode', nextMode);
      return nextMode;
    });
  };

  // Sync dark-mode body class for scrollbar styles
  useEffect(() => {
    const bodyClass = document.body.classList;
    if (mode === 'dark') {
      bodyClass.add('dark-mode');
    } else {
      bodyClass.remove('dark-mode');
    }
  }, [mode]);

  const activeTheme = getTheme(mode);

  return (
    <ThemeProvider theme={activeTheme}>
      <CssBaseline />
      <ErrorBoundary>
        <BrowserRouter>
          <Routes>
            {/* Dashboard Layout wrap */}
            <Route path="/" element={<DashboardLayout mode={mode} toggleColorMode={toggleColorMode} />}>
              <Route index element={<Dashboard />} />
              <Route path="add-shipment" element={<AddShipment />} />
              <Route path="shipments" element={<Shipments />} />
              <Route path="track" element={<TrackPackage />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="*" element={<Dashboard />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ErrorBoundary>

      {/* Global toast notification system */}
      <ToastContainer
        position="top-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme={mode}
      />
    </ThemeProvider>
  );
}

export default App;
