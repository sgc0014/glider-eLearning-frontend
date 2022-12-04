import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import CustomAlert from 'components/CustomAlert';
import Sidebar, { DrawerHeader } from './components/Sidebar';

function Admin({ children }: any) {
  return (
    <Box sx={{ display: 'flex' }}>
      <Sidebar />
      <CustomAlert />
      <Box
        component="main"
        sx={{ flexGrow: 1, bgcolor: 'background.default', p: 3 }}
      >
        <DrawerHeader />
        {children}
      </Box>
    </Box>
  );
}

export default Admin;
