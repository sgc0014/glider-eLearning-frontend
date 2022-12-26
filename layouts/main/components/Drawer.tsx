import LogoutIcon from '@mui/icons-material/Logout';
import MuiAppBar, { AppBarProps as MuiAppBarProps } from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Toolbar from '@mui/material/Toolbar';
import Typography, { TypographyProps } from '@mui/material/Typography';
import { CSSObject, Theme, styled, useTheme } from '@mui/material/styles';
import * as React from 'react';

import { Button as MuiButton, Popover, useMediaQuery } from '@mui/material';
import { UserRole } from 'constant';
import { useStoreActions, useStoreState } from 'easy-peasy';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';

const drawerWidth = 215;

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

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar
}));

interface AppBarProps extends MuiAppBarProps {
  open?: boolean;
}

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open'
})<AppBarProps>(({ theme, open }) => ({
  backgroundColor: theme.palette.common.white,
  zIndex: theme.zIndex.drawer + 1,
  height: '105px',
  boxShadow: 'none',
  borderBottom: '1px solid #E0E0E0',
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen
  }),
  [theme.breakpoints.down('sm')]: {
    backgroundColor: theme.palette.primary.main,
    borderRadius: '0 0 20px 20px',
    height: 'auto'
  }

  // ...(open && {
  //   marginLeft: drawerWidth,
  //   width: `calc(100% - ${drawerWidth}px)`,
  //   transition: theme.transitions.create(['width', 'margin'], {
  //     easing: theme.transitions.easing.sharp,
  //     duration: theme.transitions.duration.enteringScreen
  //   })
  // })
}));

const Button = styled(MuiButton, {
  shouldForwardProp: (prop) => prop !== 'open'
})(({ theme }) => ({
  fontSize: '12px',
  lineHeight: '15px'
}));
const StyledListItemButton = styled(ListItemButton, {
  shouldForwardProp: (prop) => prop !== 'open'
})(({ theme }) => ({
  ':hover': {
    background: 'transparent'
  }
}));
interface IProps extends TypographyProps {
  active?: boolean;
}
const StyledTypography = styled(Typography, {
  shouldForwardProp: (prop) => prop !== 'active'
})<IProps>(({ theme, active }: any) => ({
  ...(active && {
    borderBottom: '3px solid #006453'
  }),
  whiteSpace: 'nowrap',
  [theme.breakpoints.down('sm')]: {
    color: '#fff',
    fontSize: '12px',
    ...(active && {
      borderBottom: '3px solid #fff'
    })
  }
}));

export default function MiniDrawer() {
  const theme = useTheme();
  const router = useRouter();

  const { userProfile } = useStoreState((state: any) => state?.auth);

  const [open, setOpen] = React.useState(true);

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
  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };
  React.useEffect(() => {
    if (router.pathname) {
      setTabsList(
        tabsList.map((tab) => {
          return {
            ...tab,
            active: router.pathname === tab.path
          };
        })
      );
    }
  }, [router.pathname]);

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
  const smallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  const [tabsList, setTabsList] = React.useState([
    {
      name: 'Courses',
      path: '/',
      icon: smallScreen ? '/images/course.svg' : '/images/topbar/course.svg',
      active: false,
      visible: true
    },
    {
      name: 'Recorded Session',
      icon: smallScreen ? '/images/record.svg' : '/images/topbar/recorded.svg',
      active: false,
      visible: true,
      path: '/recorded-session'
    }
  ]);
  const { signOutSuccess } = useStoreActions((actions: any) => actions.auth);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('userProfile');
    router.push('/login');
  };
  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar position="fixed" open={open}>
        <Toolbar sx={{ height: '100%' }}>
          {smallScreen ? (
            <Box
              width={'100%'}
              display={'flex'}
              flexDirection={'column'}
              p={'10px'}
            >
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
              <Box
                width={'100%'}
                display={'flex'}
                flexWrap={'wrap'}
                alignItems={'center'}
                justifyContent={'center'}
                mt={'30px'}
              >
                <Box
                  style={{
                    display: 'flex',
                    width: '100%',
                    alignItems: 'center',
                    gap: '30px'
                  }}
                  justifyContent={'center'}
                >
                  {tabsList
                    .filter((item) => item?.visible)
                    .map((tab, index) => (
                      <Link key={index} href={tab?.path} passHref>
                        <Box>
                          <StyledListItemButton
                            sx={{
                              padding: 0
                            }}
                            disableRipple
                          >
                            <ListItemIcon
                              sx={{
                                minWidth: 0,
                                mr: '5px',
                                justifyContent: 'center'
                              }}
                            >
                              <Image
                                src={tab?.icon}
                                width={'20px'}
                                height={'20px'}
                              />
                            </ListItemIcon>
                            <ListItemText
                              primary={
                                <StyledTypography active={tab?.active}>
                                  {tab?.name}
                                </StyledTypography>
                              }
                            />
                          </StyledListItemButton>
                        </Box>
                      </Link>
                    ))}
                  <Button onClick={handleClick}>
                    <Box display={'flex'} gap={'9px'} alignItems={'center'}>
                      <Image
                        src={'/avatar.svg'}
                        alt={'notify'}
                        width={smallScreen ? '34px' : '56px'}
                        height={smallScreen ? '34px' : '56px'}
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
                      {/* <Link href="/manage/dashboard" passHref>
                        <ListItem disablePadding component="a">
                          <ListItemButton>
                            <ListItemIcon>
                              <Image
                                width={'26px'}
                                height={'26px'}
                                src={'/images/topbar/dashboard.svg'}
                                alt={'icon'}
                              />
                            </ListItemIcon>
                            <ListItemText primary="Dashboard" />
                          </ListItemButton>
                        </ListItem>
                      </Link>
                      <Link href="/manage/settings" passHref>
                        <ListItem disablePadding component="a">
                          <ListItemButton>
                            <ListItemIcon>
                              <Image
                                width={'26px'}
                                height={'26px'}
                                src={'/images/user.svg'}
                                alt={'icon'}
                              />
                            </ListItemIcon>
                            <ListItemText primary="User Profile" />
                          </ListItemButton>
                        </ListItem>
                      </Link>
                      <Link href="/manage/settings" passHref>
                        <ListItem disablePadding component="a">
                          <ListItemButton>
                            <ListItemIcon>
                              <Image
                                width={'26px'}
                                height={'26px'}
                                src={'/images/settings.svg'}
                                alt={'icon'}
                              />
                            </ListItemIcon>
                            <ListItemText primary="Settings" />
                          </ListItemButton>
                        </ListItem>
                      </Link> */}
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
              </Box>
            </Box>
          ) : (
            <Box
              display={'flex'}
              justifyContent={'space-between'}
              alignItems={'center'}
              width={'100%'}
            >
              <Link href={`/`} passHref>
                <Image
                  src={
                    userProfile?.company?.logo?.url ?? '/images/topbar/logo.svg'
                  }
                  width={'70px'}
                  height={'58px'}
                  alt={'logo'}
                  style={{
                    cursor: 'pointer'
                  }}
                />
              </Link>
              <Box
                display={'flex'}
                alignItems={'center'}
                width={'100%'}
                gap={'43px'}
                justifyContent={'center'}
                maxWidth={'534px'}
              >
                {/* <OutlinedInput
                  id="outlined-adornment-password"
                  type={'text'}
                  value={''}
                  onChange={() => {}}
                  endAdornment={
                    <InputAdornment position="end">
                      <Image
                        src={'/images/topbar/search.svg'}
                        width={'19px'}
                        height={'19px'}
                        alt={'image'}
                      />
                    </InputAdornment>
                  }
                  placeholder={
                    'search here for health Tips, Lectures & Courses'
                  }
                /> */}
                {tabsList
                  .filter((item) => item?.visible === true)

                  .map((tab, index) => (
                    <Link key={index} href={tab?.path} passHref>
                      <ListItem disablePadding sx={{ display: 'block' }}>
                        <StyledListItemButton
                          sx={{
                            minHeight: 48,
                            px: 2.5
                          }}
                          disableRipple
                        >
                          <ListItemIcon
                            sx={{
                              minWidth: 0,
                              mr: open ? 3 : 'auto',
                              justifyContent: 'center'
                            }}
                          >
                            <Image
                              src={tab?.icon}
                              width={'27px'}
                              height={'28px'}
                            />
                          </ListItemIcon>
                          <ListItemText
                            primary={
                              <StyledTypography active={tab?.active}>
                                {tab?.name}
                              </StyledTypography>
                            }
                          />
                        </StyledListItemButton>
                      </ListItem>
                    </Link>
                  ))}
              </Box>
              <Box pl={'30px'} display={'flex'} gap={'34px'}>
                <Image
                  src={'/notify.svg'}
                  alt={'notify'}
                  width={'38px'}
                  height={'38px'}
                />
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
            </Box>
          )}
        </Toolbar>
      </AppBar>
      {/* <Drawer variant="permanent" open={open}>
        <DrawerHeader>
          <Image
            src={'/logo.png'}
            width={'102px'}
            height={'102px'}
            alt={'logo'}
          />
        </DrawerHeader>
        <List>
          {tabsList.map((tab, index) => (
            <ListItem key={index} disablePadding sx={{ display: 'block' }}>
              <StyledListItemButton
                sx={{
                  minHeight: 48,
                  px: 2.5
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: open ? 3 : 'auto',
                    justifyContent: 'center'
                  }}
                >
                  <Image src={tab?.icon} width={'27px'} height={'28px'} />
                </ListItemIcon>
                <ListItemText primary={tab?.name} />
              </StyledListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer> */}
    </Box>
  );
}
