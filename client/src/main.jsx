import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// Create a premium cohesive Light Theme for the bank matching Material Design 3
const theme = createTheme({
  palette: {
    primary: {
      main: '#0A2540', // Deep Navy Blue (Chase / Stripe style)
      dark: '#051424',
      light: '#1E3A8A'
    },
    secondary: {
      main: '#2563EB', // Electric active blue
      dark: '#1D4ED8',
      light: '#60A5FA'
    },
    success: {
      main: '#10B981',
      dark: '#059669',
      light: '#A7F3D0'
    },
    error: {
      main: '#EF4444',
      dark: '#DC2626',
      light: '#FEE2E2'
    },
    warning: {
      main: '#F59E0B',
      dark: '#D97706',
      light: '#FEF3C7'
    },
    background: {
      default: '#F4F6F8', // Modern cool light gray
      paper: '#FFFFFF'
    },
    text: {
      primary: '#0F172A',
      secondary: '#64748B'
    }
  },
  typography: {
    fontFamily: '"Inter", "Outfit", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 800,
      letterSpacing: '-0.02em',
      color: '#0A2540'
    },
    h5: {
      fontWeight: 700,
      letterSpacing: '-0.015em',
      color: '#0A2540'
    },
    h6: {
      fontWeight: 700,
      color: '#0A2540'
    },
    body1: {
      fontSize: '0.95rem',
      lineHeight: 1.6
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.5
    },
    button: {
      textTransform: 'none',
      fontWeight: 600
    }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '10px',
          padding: '8px 16px',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none'
          }
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.03), 0px 1px 2px rgba(0, 0, 0, 0.02)',
          borderRadius: '16px',
          border: '1px solid #E2E8F0'
        }
      }
    }
  }
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
