import React from 'react';
import { Box, Card, Typography, Button, Container } from '@mui/material';
import { MdErrorOutline } from 'react-icons/md';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Container maxWidth="sm" sx={{ mt: 10 }}>
          <Card
            sx={{
              p: 4,
              textAlign: 'center',
              borderRadius: 3,
              boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)',
              border: '1px solid rgba(239, 68, 68, 0.2)',
            }}
          >
            <Box
              sx={{
                width: 64,
                height: 64,
                bgcolor: 'error.lighter',
                color: 'error.main',
                borderRadius: '50%',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 2.5,
              }}
            >
              <MdErrorOutline size={36} style={{ color: '#EF4444' }} />
            </Box>
            <Typography variant="h5" color="text.primary" gutterBottom sx={{ fontWeight: 700 }}>
              Something went wrong
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph sx={{ mb: 3 }}>
              An error occurred while loading this section of the portal. Try reloading the page. If the problem persists, contact support.
            </Typography>
            <Button
              variant="contained"
              color="primary"
              onClick={() => window.location.reload()}
              sx={{ px: 4, py: 1, borderRadius: 2 }}
            >
              Reload Page
            </Button>
          </Card>
        </Container>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
