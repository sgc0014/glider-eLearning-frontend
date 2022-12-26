import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import CustomAlert from 'components/CustomAlert';
import Sidebar, { DrawerHeader } from './components/Sidebar';
import {
  Button,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Popover
} from '@mui/material';
import Image from 'next/image';
import React from 'react';
import Link from 'next/link';
import { UserRole } from 'constant';
import LogoutIcon from '@mui/icons-material/Logout';
import { useStoreState } from 'easy-peasy';
import { useRouter } from 'next/router';

function Admin({ children }: any) {
  const router = useRouter();
  const { userProfile } = useStoreState((state: any) => state?.auth);

  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(
    null
  );

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const modalOpen = Boolean(anchorEl);
  const id = modalOpen ? 'simple-popover' : undefined;

  const SubMenu = [
    {
      name: 'Dashboard',
      path: '/manage/dashboard',
      icon: '/images/topbar/dashboard.svg',
      active: false,
      visible: userProfile?.role === UserRole.ADMIN
    },
    {
      name: 'User Profile',
      path: '/user',
      icon: '/images/user.svg',
      active: false,
      visible: userProfile?.role === UserRole.MEMBER
    },
    {
      name: 'Settings',
      path: '/manage/settings',
      icon: '/images/settings.svg',
      active: false,
      visible: userProfile?.role === UserRole.ADMIN
    }
  ];

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('userProfile');
    router.push('/login');
  };
  return (
    <Box sx={{ display: 'flex' }}>
      <Sidebar />
      <CustomAlert />
      <Box
        component="main"
        sx={{ flexGrow: 1, bgcolor: 'background.default', p: 3 }}
      >
        <Box display={'flex'} justifyContent={'end'}>
          <Button onClick={handleClick}>
            <Box display={'flex'} gap={'9px'} alignItems={'center'}>
              <Image
                src={'/avatar.svg'}
                alt={'notify'}
                width={'56px'}
                height={'56px'}
              />
              <Image
                src={'/images/topbar/arrow.svg'}
                width={'9.7px'}
                height={'4.2px'}
                alt={'image'}
              />
            </Box>
          </Button>
          <Popover
            id={id}
            open={modalOpen}
            anchorEl={anchorEl}
            onClose={handleClose}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'left'
            }}
            sx={{
              borderRadius: '10px',
              boxShadow: 'none'
            }}
          >
            <List>
              {SubMenu?.filter((item: any) => item?.visible).map(
                (menu: any) => (
                  <Link key={menu?.link} href={menu?.path} passHref>
                    <ListItem disablePadding component="a">
                      <ListItemButton>
                        <ListItemIcon>
                          <Image
                            width={'26px'}
                            height={'26px'}
                            src={menu?.icon}
                            alt={'icon'}
                          />
                        </ListItemIcon>
                        <ListItemText primary={menu?.name} />
                      </ListItemButton>
                    </ListItem>
                  </Link>
                )
              )}

              <ListItem disablePadding>
                <ListItemButton onClick={handleLogout}>
                  <ListItemIcon>
                    <LogoutIcon />
                  </ListItemIcon>
                  <ListItemText primary="Sign out" />
                </ListItemButton>
              </ListItem>
            </List>
          </Popover>
        </Box>
        {children}
      </Box>
    </Box>
  );
}

export default Admin;
