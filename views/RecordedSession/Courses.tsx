import {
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
import { useStoreState } from 'easy-peasy';
import useFetchAdminRecordedSession from 'hooks/useFetchAdminRecordedSession';
import useFetchCourse from 'hooks/useFetchCourse';
import CourseCard from './component/courseCard';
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

  return (
    <Box>
      <Box
        display={'flex'}
        alignItems={'center'}
        justifyContent={'space-between'}
        mb={'46px'}
      >
        <StyledTypo>Glider recorded sessions</StyledTypo>
      </Box>
      <Box
        display={'flex'}
        alignItems={'center'}
        justifyContent={'space-between'}
        mb={'46px'}
      >
        <Box display={'flex'} alignItems={'center'} gap={'17px'}>
          <FormControl fullWidth>
            <InputLabel id="demo-simple-select-label">Select date</InputLabel>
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
          <FormControl fullWidth>
            <InputLabel id="demo-simple-select-label">
              Select Instructors
            </InputLabel>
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
          <FormControl fullWidth>
            <InputLabel id="demo-simple-select-label">
              Select Session Time
            </InputLabel>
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
        </Box>
        <TextField placeholder="Search" />
      </Box>
      <CardList card={CourseCard} list={recordedSessions} />
    </Box>
  );
}
