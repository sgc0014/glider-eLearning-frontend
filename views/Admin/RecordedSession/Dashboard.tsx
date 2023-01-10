import { Button, Grid, InputAdornment, OutlinedInput } from '@mui/material';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { styled, TypographyProps } from '@mui/system';
import AdminCourse from 'components/Admin/AdminCourse';
import { useStoreState } from 'easy-peasy';
import useAdminFetchCourse from 'hooks/useFetchAdminCourse';
import useFetchAdminRecordedSession from 'hooks/useFetchAdminRecordedSession';
import Image from 'next/image';
import Link from 'next/link';
import * as React from 'react';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const StyledTypo = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '36px',
  lineHeight: '43px',
  fontWeight: '400',
  color: theme.palette.common.black
}));

function Dashboard() {
  useFetchAdminRecordedSession({ isAdmin: true });
  const { recordedSessions } = useStoreState(
    (actions: any) => actions.adminRecordedSession
  );

  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  const handleOpen = () => {};
  return (
    <Box>
      <Box
        display={'flex'}
        alignItems={'center'}
        justifyContent={'space-between'}
      >
        <StyledTypo>Recorded Session</StyledTypo>
        <Link href={'/manage/recorded-session/create'} passHref>
          <Button
            variant="contained"
            color={'primary'}
            sx={{ margin: '0 0 auto auto' }}
          >
            New Recorded session
          </Button>
        </Link>
      </Box>

      <Box mt={'25px'}>
        <Box mb={'20px'}>
          {/* <OutlinedInput
            fullWidth
            id="outlined-adornment-password"
            type={'text'}
            value={''}
            onChange={() => {}}
            startAdornment={
              <InputAdornment sx={{ marginRight: '14px' }} position="end">
                <Image
                  src={'/images/topbar/search.svg'}
                  width={'19px'}
                  height={'19px'}
                  alt={'image'}
                />
              </InputAdornment>
            }
            placeholder={'search here for health Tips, Lectures & Courses'}
          /> */}
        </Box>

        <Grid container spacing={2}>
          {recordedSessions.map((course: any) => (
            <Grid key={course?.id} item xs={4}>
              <AdminCourse recordedSessions={true} course={course} />
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}

export default Dashboard;
