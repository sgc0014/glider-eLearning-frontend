import { Box, styled } from '@mui/material';
import CustomAlert from 'components/CustomAlert';
import React from 'react';
import MiniDrawer from './components/Drawer';

const StyledBox = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'collapse'
})<any>(({ theme, collapse }) => ({
  marginTop: '110px',
  [theme.breakpoints.down(768)]: {
    marginTop: '200px'
  }
}));
function Main({ children }: { children: React.ReactNode }) {
  return (
    <React.Fragment>
      <MiniDrawer />
      <CustomAlert />

      <StyledBox component="main" sx={{ flexGrow: 1, p: { xs: 0, sm: 3 } }}>
        {children}
      </StyledBox>
    </React.Fragment>
  );
}

export default Main;
