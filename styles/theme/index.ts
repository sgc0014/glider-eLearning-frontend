import palette from './palette';
import typography from './typography';
import { createTheme } from '@mui/material';

// Create a theme instance.
const theme = createTheme({
  palette,
  typography
});

export default theme;
