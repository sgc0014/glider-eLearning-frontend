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
    main: primary,
    light: 'rgba(0, 100, 83, 0.4)'
  },

  custom: {
    main: '#33373D'
  },
  grey: {
    '100': '#333333',
    '200': '#4F4F4F',
    '300': '#828282',
    '400': '#BDBDBD',
    '500': '#6B6B6B',
    '600': '#EDEDED',
    '700': '#D9D9D9'
    ,

  },
  error: {
    main: '#FF0000 '
  }
};

export default palette;
