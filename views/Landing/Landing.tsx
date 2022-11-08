import { Button, Typography } from '@mui/material';
import { Box, BoxProps, styled } from '@mui/system';
import Image from 'next/image';
import React from 'react';

const StyledBox = styled(Box)<BoxProps>(({ theme }) => ({
  backgroundImage: `url(${'/images/landing.png'})`,
  backgroundRepeat: ' no-repeat',
  backgroundSize: 'cover'
}));
function Landing() {
  return (
    <StyledBox
      display={'flex'}
      flexDirection={'column'}
      justifyContent={'center'}
      alignItems={'center'}
      textAlign={'center'}
    >
      <Image
        src={'/images/logo.png'}
        width={'133px'}
        height={'77px'}
        alt={'logo'}
      />
      <Typography>
        It’s your future. It’s your time. It’s your brand-new tomorrow. It’s
        Glider Consultancy.
      </Typography>
      <Button variant={'contained'}>Free Trial</Button>
    </StyledBox>
  );
}

export default Landing;
