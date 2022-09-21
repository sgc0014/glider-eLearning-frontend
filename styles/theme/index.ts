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
          textTransform: 'capitalize'
        }
      }
    }
  }
});

export default theme;
