import { Box } from '@mui/material';
import CustomAlert from 'components/CustomAlert';
import React from 'react';

function Alternate({ children }: { children: React.ReactNode }) {
  return (
    <React.Fragment>
       <CustomAlert />
      <Box
        component="main"
        sx={{ flexGrow: 1, background: 'rgba(189 ,187, 187,0.1)' }}
      >
        {children}
      </Box>
    </React.Fragment>
  );
}

export default Alternate;
