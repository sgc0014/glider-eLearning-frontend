import { Box } from '@mui/material';
import React from 'react';
import MiniDrawer from './components/Drawer';

function Main({ children }: { children: React.ReactNode }) {
  return (
    <React.Fragment>
      <MiniDrawer />
      <Box
        ml={'240px'}
        mt={'110px'}
        component="main"
        sx={{ flexGrow: 1, p: 3 }}
      >
        {children}
      </Box>
    </React.Fragment>
  );
}

export default Main;
