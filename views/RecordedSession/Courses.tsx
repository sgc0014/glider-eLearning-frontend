import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectProps,
  TextField,
  Typography,
  TypographyProps,
  useMediaQuery
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { Box } from '@mui/system';
import CardList from 'components/CardList';
import { useStoreActions, useStoreState } from 'easy-peasy';
import useFetchAdminRecordedSession from 'hooks/useFetchAdminRecordedSession';
import useFetchCourse from 'hooks/useFetchCourse';
import CourseCard from './component/courseCard';
import CustomDay from './component/DatePicker';
import { useEffect, useState } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { SessionTime, UserRole } from 'constant';
import SearchIcon from '@mui/icons-material/Search';
import { useMutation } from '@tanstack/react-query';
import { fetchRecordedSession } from 'api/api';
import { debounce } from 'lodash';
import useFetchUsers from 'hooks/useUsersList';
import { useTheme } from '@emotion/react';
import Loader from './loader';
const StyledTypo = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '16px',
  lineHeight: '19.36px',
  fontWeight: '600'
}));
const StyledSelect = styled(Select)<SelectProps>(({ theme }) => ({
  // border: '1px solid #c4c4c4',
  borderRadius: '6px'
}));

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250
    }
  }
};
export default function Courses() {
  const smUp = useMediaQuery('(max-width:600px)');

  useFetchAdminRecordedSession({ isAdmin: true });
  const { recordedSessions } = useStoreState(
    (actions: any) => actions.adminRecordedSession
  );
  const { userProfile } = useStoreState((actions: any) => actions.auth);
  const { fetchRecordedSessionSuccess } = useStoreActions(
    (actions: any) => actions.adminRecordedSession
  );

  useFetchUsers({
    role:
      userProfile?.role === UserRole.MEMBER
        ? userProfile?.role
        : UserRole.INSTRUCTOR,
    isRecorded: true
  });
  const { instructors } = useStoreState((actions: any) => actions.users);

  const [date, setDate] = useState<Dayjs | null>(null);
  const [session, setSession] = useState(null);
  const [search, setSearch] = useState(null);
  const [instructor, setInstructor] = useState(null);
  const [filtering, setFiltering] = useState(false);

  const start = date && date.startOf('week');
  const end = date && date.endOf('week');

  const filterMutation: any = useMutation({
    mutationFn: (params: any) => {
      return fetchRecordedSession({
        dateFrom: start ? start?.format('YYYY-MM-DD') : undefined,
        dateTo: end ? end?.format('YYYY-MM-DD') : undefined,
        session: session ? session : undefined,
        name: search ? search : undefined,
        instructor: instructor ? instructor : undefined
      });
    }
  });
  const allSession = [
    {
      name: SessionTime.MORNING,
      title: '5 - 12 AM',
      value: 'Morning'
    },
    {
      name: SessionTime.EVENING,
      title: ' 5 - 12 AM',
      value: 'Evening'
    }
    // {
    //   name: SessionTime.EARLY_MORNING,
    //   title: '5 - 8 AM',
    //   value: 'Early Morning'
    // },
    // {
    //   name: SessionTime.LATE_MORNING,
    //   title: ' 5 - 12 AM',
    //   value: 'Late Morning'
    // },
    // {
    //   name: SessionTime.EARLY_AFTERNOON,
    //   title: '11 - 12 AM',
    //   value: 'Early Afternoon'
    // },
    // {
    //   name: SessionTime.AFTERNOON,
    //   title: ' 5 - 12 AM',
    //   value: 'Afternoon'
    // },
    // {
    //   name: SessionTime.LATE_AFTERNOON,
    //   title: ' 5 - 12 AM',
    //   value: 'Late Afternoon'
    // },
    // {
    //   name: SessionTime.NIGHT,
    //   title: ' 5 - 12 AM',
    //   value: 'Night'
    // }
  ];
  const reset = () => {
    setSearch(null);
    setSession(null);
    setDate(null);
  };
  var runFilter = debounce(function (search?) {
    if (!search) {
      setFiltering(true);
    }
    filterMutation.mutate(
      {
        start,
        end,
        session,
        name: search
      },
      {
        onSuccess: (data: any) => {
          fetchRecordedSessionSuccess({ data: data, filter: true });
          setFiltering(false);
        },
        onError: () => {
          setFiltering(false);
        }
      }
    );
  }, 1000);
  useEffect(() => {
    runFilter();
  }, [date, session, instructor]);

  useEffect(() => {
    runFilter(search);
  }, [search]);

  return (
    <Box>
      {filtering && <Loader />}
      {smUp && (
        <Box sx={{ display: { sm: 'none' } }} pt={'20px'} pb={'19px'}>
          <StyledTypo>Recorded Session</StyledTypo>
        </Box>
      )}

      <Box
        display={'flex'}
        justifyContent={'space-between'}
        mb={'46px'}
        flexDirection={{ xs: 'column', sm: 'column', md: 'row' }}
      >
        <Box
          display={'flex'}
          alignItems={'center'}
          gap={'17px'}
          flexWrap={'wrap'}
        >
          <Box width={{ xs: '100%', sm: '100%', md: 'auto' }}>
            <InputLabel id="demo-simple-select-label" sx={{ fontSize: '13px' }}>
              Select Date
            </InputLabel>
            <FormControl fullWidth>
              <CustomDay value={date} setValue={setDate} />
            </FormControl>
          </Box>
          <Box width={{ xs: '100%', sm: '100%', md: 'auto' }}>
            <InputLabel id="demo-simple-select-label" sx={{ fontSize: '13px' }}>
              Select Instructors
            </InputLabel>
            <FormControl fullWidth>
              <StyledSelect
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={instructor}
                onChange={(e: any) => {
                  setInstructor(e.target.value);
                }}
                sx={{ minWidth: '240px', height: '51px' }}
                fullWidth
                MenuProps={MenuProps}
              >
                {instructors &&
                  instructors.map((user: any) => (
                    <MenuItem key={user?.id} value={user?.id}>
                      {user?.name}
                    </MenuItem>
                  ))}
              </StyledSelect>
            </FormControl>
          </Box>
          <Box width={{ xs: '100%', sm: '100%', md: 'auto' }}>
            <InputLabel id="demo-simple-select-label" sx={{ fontSize: '13px' }}>
              Select Session Time
            </InputLabel>
            <FormControl fullWidth>
              <StyledSelect
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={session}
                onChange={(e: any) => {
                  setSession(e.target.value);
                }}
                sx={{ minWidth: '240px', height: '51px' }}
                fullWidth
                MenuProps={MenuProps}
                placeholder="Morning"
              >
                {allSession.map((session) => (
                  <MenuItem key={session?.name} value={session?.name}>
                    {session?.value}
                  </MenuItem>
                ))}
              </StyledSelect>
            </FormControl>
          </Box>
        </Box>
        <Box
          width={{ xs: '100%', sm: '100%', md: 'auto' }}
          mt={{ xs: '17px', sm: '17px', md: '0', lg: '0' }}
        >
          <InputLabel id="demo-simple-select-label" sx={{ fontSize: '13px' }}>
            Search Recorded Session
          </InputLabel>
          <TextField
            placeholder="search by session name"
            InputProps={{
              endAdornment: <SearchIcon />
            }}
            inputProps={{
              style: {
                padding: '13.5px 14px'
              }
            }}
            value={search}
            fullWidth
            onChange={(e: any) => {
              setSearch(e.target.value);
            }}
          />
          {/* <Button onClick={reset}>Reset</Button> */}
        </Box>
      </Box>
      <CardList card={CourseCard} list={recordedSessions} />
    </Box>
  );
}
