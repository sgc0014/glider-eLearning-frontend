import MailIcon from '@mui/icons-material/Mail';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import { styled, Typography, TypographyProps } from '@mui/material';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Toolbar from '@mui/material/Toolbar';
import { Box } from '@mui/system';
import Link from 'next/link';

const drawerWidth = 315;
const StyledTypo = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '22px',
  lineHeight: '26px',
  fontWeight: '400',
  color: theme.palette.common.white,
  textTransform: 'uppercase',
  letterSpacing: '0.2em'
}));
function Sidebar({ children }: any) {
  const path = [
    {
      name: 'Courses',
      route: '/manage/dashboard'
    },
    // {
    //   name: 'Settings',
    //   route: '/manage/setting'
    // },
    {
      name: 'User list',
      route: '/manage/userList'
    }
  ];
  return (
    <Drawer
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          bgcolor: 'primary.main',
          color: '#fff'
        }
      }}
      variant="permanent"
      anchor="left"
    >
      <Box padding={'23px'} textAlign={'center'}>
        <StyledTypo>Glider</StyledTypo>
      </Box>
      <Divider sx={{ background: '#fff', marginBottom: '20px' }} />
      <List>
        {path.map((item) => (
          <Link key={item.name} href={item?.route}>
            <ListItem disablePadding>
              <ListItemButton>
                <ListItemIcon></ListItemIcon>
                <ListItemText
                  primary={<Typography color={'white'}>{item.name}</Typography>}
                />
              </ListItemButton>
            </ListItem>
          </Link>
        ))}
      </List>
    </Drawer>
  );
}

export default Sidebar;
