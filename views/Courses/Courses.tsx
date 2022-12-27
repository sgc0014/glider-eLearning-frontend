import {
  MenuItem,
  Select,
  SelectProps,
  Typography,
  TypographyProps
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { Box } from '@mui/system';
import CardList from 'components/CardList';
import { useStoreState } from 'easy-peasy';
import useFetchCourse from 'hooks/useFetchCourse';
import { useState } from 'react';
const StyledTypo = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '24px',
  lineHeight: '29px',
  fontWeight: '600',
  color: theme.palette.grey[100],
  [theme.breakpoints.down('sm')]: {
    fontSize: '16px',
    paddingLeft: '9px'
  }
}));
const StyledSelect = styled(Select)<SelectProps>(({ theme }) => ({
  // border: '1px solid #c4c4c4',
  borderRadius: '6px'
}));

export default function Courses() {
  // useFetchAdminRecordedSession({ isAdmin: true });
  useFetchCourse();

  const { courses } = useStoreState((actions: any) => actions.courses);
  // const { recordedSessions } = useStoreState(
  //   (actions: any) => actions.adminRecordedSession
  // );

  const [SelectedType, setSelectedType] = useState('Course');
  // console.log('SelectedType', SelectedType, recordedSessions, courses);
  return (
    <Box>
      <Box
        display={'flex'}
        alignItems={'center'}
        justifyContent={'space-between'}
        mb={{ xs: '25px', sm: '25px', md: '46px' }}
      >
        <StyledTypo>Glider Online courses</StyledTypo>
        {/* <StyledSelect
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={SelectedType}
          onChange={(e: any) => {
            setSelectedType(e.target.value);
          }}
          sx={{ width: '240px', height: '51px' }}
        >
          <MenuItem value={'Course'}>Course</MenuItem>
          <MenuItem value={'recordedSession'}>Recorded Session</MenuItem>
        </StyledSelect> */}
      </Box>
      <CardList list={courses} />
    </Box>
  );
}
