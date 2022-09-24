import { TypographyOptions } from '@mui/material/styles/createTypography';
import palette from './palette';

const typography: TypographyOptions = {
  fontFamily: ['Inter', 'Roboto Slab', 'sans-serif', 'Montserrat'].join(','),
  allVariants: {},
  h1: {
    fontWeight: 400,
    fontSize: '48px',
    lineHeight: '63px',
    color: 'rgba(9, 21, 39, 0.85)'
  },
  h2: {
    fontWeight: 400,
    fontSize: '36px',
    lineHeight: '47px',
    color: '#091527'

    // [theme.breakpoints.down('sm')]: {
    //   fontSize: '24px',
    //   lineHeight: '29px'
    // }
  },
  h3: {
    fontWeight: 400,
    fontSize: '24px',
    lineHeight: '32px',
    color: '#091527'
  },
  h4: {
    fontWeight: 400,
    fontSize: '18px',
    lineHeight: '24px'
  },
  h5: {
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '28px',
    textTransform: 'capitalize'
  },
  h6: {
    fontWeight: 300,
    fontSize: '12px',
    lineHeight: '15.83px'
  },
  subtitle1: {
    fontWeight: 300,
    fontSize: '18px',
    letterSpacing: '-0.05px',
    lineHeight: '22px'
  },
  subtitle2: {
    fontWeight: 300,
    fontSize: '14px',
    lineHeight: '18.46px'
  },
  body1: {
    fontSize: '16px',
    fontWeight: 400,
    lineHeight: '24px',
    color: '#33373D'
  },
  body2: {
    fontSize: '12px',
    letterSpacing: '-0.04px',
    lineHeight: '14px'
  },
  button: {
    fontSize: '14px'
  },
  caption: {
    fontSize: '12px',
    lineHeight: '13px'
  },
  overline: {
    color: palette.text?.secondary,
    fontSize: '11px',
    fontWeight: 500,
    letterSpacing: '0.33px',
    lineHeight: '13px'
  }
};
export default typography;
