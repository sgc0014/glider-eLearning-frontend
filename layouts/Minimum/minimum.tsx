import { Box } from '@mui/material';
import CustomAlert from 'components/CustomAlert';
import Image from 'next/image';
import React from 'react';

function Minimum({ children }: { children: React.ReactNode }) {
  return (
    <React.Fragment>
       <CustomAlert />
      <Box
        display={'flex'}
        justifyContent={'center'}
        alignItems={'center'}
        p={' 9px 0'}
        boxShadow={' 0px 4px 4px rgba(0, 0, 0, 0.25)'}
      >
        <Image
          src={'/images/logo.png'}
          width={'99px'}
          height={'57px'}
          layout={'fixed'}
          alt={'logo'}
          objectFit={'cover'}
        />
      </Box>
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        {children}
      </Box>
    </React.Fragment>
  );
}

export default Minimum;
