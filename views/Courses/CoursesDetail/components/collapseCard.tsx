import {
  Box,
  BoxProps,
  Checkbox,
  Collapse,
  styled,
  Typography
} from '@mui/material';
import { TypographyProps } from '@mui/system';
import Image from 'next/image';
import React from 'react';

const StyledTypo3 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '16px',
  lineHeight: '19.15px',
  fontWeight: '700',
  color: theme.palette.common.black,
  opacity: 0.8,
  fontFamily: 'Montserrat'
}));
const StyledTypo4 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '12px',
  lineHeight: '19.15px',
  fontWeight: '400',
  color: theme.palette.common.black,
  opacity: 0.8
}));
const StyledTypo5 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '17.07px',
  fontWeight: '600',
  color: theme.palette.common.black,
  opacity: 0.8
}));
const StyledTypo6 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '12px',
  lineHeight: '19.21px',
  fontWeight: '400',
  color: theme.palette.common.black,
  opacity: 0.8
}));
const StyledBox = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'collapse'
})<any>(({ theme, collapse }) => ({
  background: 'transparent',
  '&:hover': {
    background: theme.palette.primary.main,
    cursor: 'pointer',
    '& > span >svg': {
      fill: '#fff'
    },
    '& > span ': {
      color: theme.palette.primary.main
    },
    '& >div >p': {
      color: '#fff',
      opacity: 1
    },
    '& >div>div >p': {
      color: '#fff',
      opacity: 0.8
    }
  }
}));

function CollapseCard() {
  const [collapse, setCollapse] = React.useState(false);
  return (
    <Box width={'381px'}>
      <Box
        height={'80px'}
        borderRadius={'4px'}
        sx={{ background: 'rgba(28, 137, 255, 0.05)', cursor: 'pointer' }}
        padding={'20px 24px'}
        onClick={() => setCollapse((prev) => !prev)}
      >
        <Box
          display={'flex'}
          justifyContent={'space-between'}
          alignItems={'center'}
        >
          <StyledTypo3>Session 1 : Lecture Contents</StyledTypo3>
          <Image
            src={'/images/arrow.svg'}
            width={'8px'}
            height={'14.67px'}
            alt={'img'}
          />
        </Box>

        <Box mt={'2px'}>
          <StyledTypo4>0/6 | 45min</StyledTypo4>
        </Box>
      </Box>
      <Collapse in={collapse}>
        <Box display={'flex'} flexDirection={'column'}>
          <Chapter collapse={collapse} />
          <Chapter collapse={collapse} />
        </Box>
      </Collapse>
    </Box>
  );
}
export const Chapter = ({ collapse }: any) => {
  return (
    <StyledBox
      collapse={collapse}
      display={'flex'}
      justifyContent={'space-between'}
      alignItems={'start'}
      gap={'23px'}
      p={'18px'}
    >
      <Checkbox color={'primary'} defaultChecked />
      <Box display={'flex'} flexDirection={'column'} gap={'9px'}>
        <StyledTypo5>1. Fighting Corona Virus with Vitamin-D</StyledTypo5>
        <Box display={'flex'} gap={'6px'}>
          <Image
            src={'/images/playIcon.svg'}
            width={'11px'}
            height={'11px'}
            alt={'img'}
          />
          <StyledTypo6>5 min</StyledTypo6>
        </Box>
      </Box>
    </StyledBox>
  );
};
export default CollapseCard;
