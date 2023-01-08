import * as React from 'react';
import Link from 'next/link';

import { styled, useTheme, Theme, CSSObject } from '@mui/material/styles';
import MuiDrawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';
import { Box } from '@mui/system';
import Image from 'next/image';

const drawerWidth = 315;

const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen
  }),
  overflowX: 'hidden'
});

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen
  }),
  overflowX: 'hidden',
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up('sm')]: {
    width: `calc(${theme.spacing(8)} + 1px)`
  }
});

export const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar
}));

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== 'open'
})(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: 'nowrap',
  boxSizing: 'border-box',
  ...(open && {
    ...openedMixin(theme),
    '& .MuiDrawer-paper': openedMixin(theme)
  }),
  ...(!open && {
    ...closedMixin(theme),
    '& .MuiDrawer-paper': closedMixin(theme)
  })
}));
export default function MiniDrawer() {
  const theme = useTheme();
  const [open, setOpen] = React.useState(true);

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  const path = [
    {
      name: 'Courses',
      route: '/manage/dashboard',
      icon: '/images/courses.svg'
    },
    {
      name: 'Recorded Session',
      route: '/manage/recorded-session',
      icon: '/images/video2.svg'
    },
    {
      name: 'Settings',
      route: '/manage/settings',
      icon: '/images/settings2.svg'
    },
    {
      name: 'User list',
      route: '/manage/userList',
      icon: '/images/userList.svg'
    }
  ];

  return (
    <Drawer
      sx={{
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          boxSizing: 'border-box',
          bgcolor: 'primary.main',
          color: '#fff'
        }
      }}
      variant="permanent"
      open={open}
    >
      <DrawerHeader>
        <Box flex={1} pl={'22px'}>
          {open && (
            <Box display={'flex'} gap={'15px'}>
              <Image
                src={'/images/altLogo.svg'}
                width={'48px'}
                height={'41px'}
                objectFit={'contain'}
                alt={'logo'}
              />
              <Link href={`/`} passHref>
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontsize: '16px',
                    lineheight: '19px',
                    color: '#fff',
                    cursor: 'pointer'
                  }}
                >
                  Glider
                  <br /> Consultancy
                </Typography>
              </Link>
            </Box>
          )}
        </Box>
        <Box>
          {open ? (
            <IconButton onClick={handleDrawerClose}>
              <CloseIcon sx={{ color: 'white' }} />
            </IconButton>
          ) : (
            <IconButton onClick={handleDrawerOpen}>
              <MenuIcon sx={{ color: 'white' }} />
            </IconButton>
          )}
        </Box>
      </DrawerHeader>
      <Divider sx={{ marginBottom: '30px' }} />
      <List>
        {path.map((item, index) => (
          <Link key={item.name} href={item?.route}>
            <ListItem key={item.name} disablePadding sx={{ display: 'block' }}>
              <ListItemButton
                sx={{
                  minHeight: 48,
                  justifyContent: open ? 'initial' : 'center',
                  px: 2.5
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: open ? 3 : 'auto',
                    justifyContent: 'center',
                    color: 'white'
                  }}
                >
                  <Image
                    src={item.icon ?? '/'}
                    width={'24px'}
                    height={'24px'}
                    alt={'icons'}
                  />
                </ListItemIcon>
                <ListItemText
                  primary={<Typography color={'white'}>{item.name}</Typography>}
                  sx={{ opacity: open ? 1 : 0 }}
                />
              </ListItemButton>
            </ListItem>
          </Link>
        ))}
      </List>
    </Drawer>
  );
}
