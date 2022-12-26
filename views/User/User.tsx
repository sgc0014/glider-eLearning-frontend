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
import UserSetting from './UserSetting';
const StyledTypo = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '24px',
  lineHeight: '29px',
  fontWeight: '600',
  color: theme.palette.grey[100]
}));
const StyledSelect = styled(Select)<SelectProps>(({ theme }) => ({
  // border: '1px solid #c4c4c4',
  borderRadius: '6px'
}));

export default function User() {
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
      <UserSetting />
      <Box
        display={'flex'}
        alignItems={'center'}
        justifyContent={'space-between'}
        mb={'46px'}
      >
        <StyledTypo>My courses</StyledTypo>
      </Box>
      <CardList list={courses} />
    </Box>
  );
}
