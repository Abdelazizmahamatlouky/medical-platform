import { createTheme } from '@mui/material/styles';

export const medicalTheme = createTheme({
  palette: {
    primary: {
      main: '#0066CC',
      light: '#4D94FF',
      dark: '#004C99',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#00C853',
      light: '#5EFC82',
      dark: '#009624',
    },
    error: {
      main: '#FF3B30',
      light: '#FF6960',
      dark: '#C62828',
    },
    warning: {
      main: '#FF9500',
      light: '#FFB74D',
      dark: '#F57C00',
    },
    info: {
      main: '#5AC8FA',
      light: '#80D4FF',
      dark: '#007AFF',
    },
    success: {
      main: '#34C759',
      light: '#68D391',
      dark: '#2E7D32',
    },
    background: {
      default: '#F8FAFC',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1E293B',
      secondary: '#64748B',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
      letterSpacing: '-0.5px',
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 700,
      letterSpacing: '-0.25px',
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 600,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 12,
          padding: '10px 24px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 12px 40px rgba(0, 0, 0, 0.15)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: {
          borderRadius: 20,
        },
      },
    },
  },
});