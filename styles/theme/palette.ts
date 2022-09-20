import { PaletteOptions } from '@mui/material';

const primary = '#006453';
const secondary = '#fff';
const textPrimary = '#006453';
const textSecondary = '#fff';

declare module '@mui/material/styles' {
  interface Palette {
    custom: Palette['primary'];
  }

  // allow configuration using `createTheme`
  interface PaletteOptions {
    custom?: PaletteOptions['primary'];
  }
}

// Update the Button's color prop options
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    custom: true;
  }
}
const palette: PaletteOptions = {
  primary: {
    main: primary
  },

  custom: {
    main: '#33373D'
  }
};

export default palette;
