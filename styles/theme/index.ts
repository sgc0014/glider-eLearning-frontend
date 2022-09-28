import palette from './palette';
import typography from './typography';
import { createTheme } from '@mui/material';

// Create a theme instance.
const theme = createTheme({
  palette,
  typography,
  components: {
    MuiButton: {
      styleOverrides: {
        contained: {
          textTransform: 'capitalize',
          borderRadius: '5px'
        },
        containedPrimary: {
          background: '#006453',
          color: '#fff'
        },
        containedSecondary: {
          background: '#fff',
          color: '#000',
          '&:hover': {
            background: 'rgba(255,255,255,0.4)'
          }
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          padding: '23px',
          boxShadow: 'none',
          borderRadius: '10px'
        }
      }
    }
  }
});

export default theme;
