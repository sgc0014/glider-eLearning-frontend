import {
  Divider,
  IconButton,
  Tab,
  TabProps,
  Tabs,
  Typography
} from '@mui/material';
import { Box, BoxProps, styled, TypographyProps } from '@mui/system';
import ConfirmationDialog from 'components/Confirmation';
import { UserRole } from 'constant';
import useFetchAdminCourseDetails from 'hooks/useFetchAdminCourseDetails ';
import useFetchCourseDetails from 'hooks/useFetchCourseDetails';
import useFetchUsers from 'hooks/useUsersList';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React from 'react';
import Curriculum from './Curriculum';
import InviteDropdown from './Invite/InviteDropdown';
import Publish from './Publish';
import Settings from './Settings';

const StyledBox = styled(Box)<BoxProps>(({ theme }) => ({
  background: theme.palette.primary.main
}));
const StyledTypo = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '16px',
  lineHeight: '19.36px',
  fontWeight: '600',
  color: theme.palette.common.white,
  fontFamily: 'Inter'
}));
const StyledTab = styled(Tab)<TabProps>(({ theme }) => ({
  fontFamily: 'Inter',
  fontSize: '16px',
  lineHeight: '19.36px',
  fontWeight: 400,
  padding: '44px',
  textTransform: 'capitalize',
  opacity: 1
}));
export default function AddCourses() {
  const router = useRouter();
  const courseId = router.query.slug;
  useFetchUsers({ role: UserRole.MEMBER });
  useFetchAdminCourseDetails({ courseId });

  const [value, setValue] = React.useState(0);
  const [openModal, setOpenModal] = React.useState(false);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  const redirect = () => {
    setOpenModal(true);
  };
  return (
    <Box>
      <StyledBox
        p={'20px'}
        display={'flex'}
        alignItems={'center'}
        justifyContent={'space-between'}
      >
        <Box display={'flex'} alignItems={'center'} gap={'16px'}>
          <IconButton onClick={redirect}>
            <Image
              width={'18px'}
              height={'18px'}
              src={'/images/close.svg'}
              alt={'close'}
            />
          </IconButton>
          <ConfirmationDialog
            setOpenModal={setOpenModal}
            openModal={openModal}
            acceptText={'Confirm'}
            rejectText={'Cancel'}
            title={'Are you sure you want to leave this page?'}
            handleConfirm={() => router.push('/manage/dashboard')}
          />

          <Divider sx={{ width: '1px', height: '22px', background: '#fff' }} />
          <StyledTypo>Courses</StyledTypo>
        </Box>
        <StyledTypo>Courses Name</StyledTypo>
        <Box></Box>
      </StyledBox>
      <Box sx={{ width: '100%' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="basic tabs example"
          >
            <StyledTab label="Curriculum" />
            <StyledTab label="Settings" />
            <StyledTab label="Invite" />
            <StyledTab label="Publish" />
          </Tabs>
        </Box>
        <TabPanel value={value} index={0}>
          <Curriculum />
        </TabPanel>
        <TabPanel value={value} index={1}>
          <Settings />
        </TabPanel>
        <TabPanel value={value} index={2}>
          <InviteDropdown />
        </TabPanel>
        <TabPanel value={value} index={3}>
          <Publish />
        </TabPanel>
      </Box>
    </Box>
  );
}

function TabPanel(props: any) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box>{children}</Box>}
    </div>
  );
}
