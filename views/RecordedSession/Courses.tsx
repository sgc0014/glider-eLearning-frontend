import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectProps,
  TextField,
  Typography,
  TypographyProps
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
import { SessionTime } from 'constant';
import SearchIcon from '@mui/icons-material/Search';
import { useMutation } from '@tanstack/react-query';
import { fetchRecordedSession } from 'api/api';
import { debounce } from 'lodash';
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
  useFetchAdminRecordedSession({ isAdmin: true });
  const { recordedSessions } = useStoreState(
    (actions: any) => actions.adminRecordedSession
  );
  const { fetchRecordedSessionSuccess } = useStoreActions(
    (actions: any) => actions.adminRecordedSession
  );
  const [date, setDate] = useState<Dayjs | null>(null);
  const [session, setSession] = useState(null);
  const [search, setSearch] = useState(null);

  const start = date && date.startOf('week');
  const end = date && date.endOf('week');

  const filterMutation: any = useMutation({
    mutationFn: (params: any) => {
      return fetchRecordedSession({
        dateFrom: start ? start?.format('YYYY-MM-DD') : undefined,
        dateTo: end ? end?.format('YYYY-MM-DD') : undefined,
        session: session ? session : undefined,
        name: search ? search : undefined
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
      name: SessionTime.EARLY_MORNING,
      title: '5 - 8 AM',
      value: 'Early Morning'
    },
    {
      name: SessionTime.LATE_MORNING,
      title: ' 5 - 12 AM',
      value: 'Late Morning'
    },
    {
      name: SessionTime.EARLY_AFTERNOON,
      title: '11 - 12 AM',
      value: 'Early Afternoon'
    },
    {
      name: SessionTime.AFTERNOON,
      title: ' 5 - 12 AM',
      value: 'Afternoon'
    },
    {
      name: SessionTime.LATE_AFTERNOON,
      title: ' 5 - 12 AM',
      value: 'Late Afternoon'
    },
    {
      name: SessionTime.NIGHT,
      title: ' 5 - 12 AM',
      value: 'Night'
    }
  ];
  const reset = () => {
    setSearch(null);
    setSession(null);
    setDate(null);
  };
  var runFilter = debounce(function () {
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
        },
        onError: () => {}
      }
    );
  }, 1000);
  useEffect(() => {
    runFilter();
  }, [date, search, session, search]);

  return (
    <Box>
      <Box
        display={'flex'}
        alignItems={'center'}
        justifyContent={'space-between'}
        mb={'46px'}
      ></Box>
      <Box
        display={'flex'}
        alignItems={'center'}
        justifyContent={'space-between'}
        mb={'46px'}
      >
        <Box display={'flex'} alignItems={'center'} gap={'17px'}>
          <Box>
            <InputLabel id="demo-simple-select-label">Select Date</InputLabel>
            <FormControl fullWidth>
              <CustomDay value={date} setValue={setDate} />
            </FormControl>
          </Box>
          {/* <Box>
            <InputLabel id="demo-simple-select-label">
              Select Instructors
            </InputLabel>
            <FormControl fullWidth>
              <StyledSelect
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={10}
                onChange={() => {}}
                sx={{ width: '240px', height: '51px' }}
                MenuProps={MenuProps}
              >
                <MenuItem value={10}>All type</MenuItem>
                <MenuItem value={20}>Twenty</MenuItem>
                <MenuItem value={30}>Thirty</MenuItem>
              </StyledSelect>
            </FormControl>
          </Box> */}
          <Box>
            <InputLabel id="demo-simple-select-label">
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
                sx={{ width: '240px', height: '51px' }}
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
        <Box>
          <InputLabel id="demo-simple-select-label">Search Course</InputLabel>
          <TextField
            placeholder="Search"
            InputProps={{
              endAdornment: <SearchIcon />
            }}
            value={search}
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
