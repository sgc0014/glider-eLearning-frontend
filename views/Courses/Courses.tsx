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

export default function Courses() {
  const list = [
    {
      session: 'Session -01',
      name: 'Recovering From Mental Illness',
      author: 'Dr.  Roger Gaalant',
      runtime: '2 hrs 34 mins',
      lectureCount: 6,
      objective: [
        'How to cope with depression  & Anxiety',
        'How to meditationn & yoga helps in reaching peaceful mind state',
        'How to view & fight with Negative thoughts  &Vibes'
      ],
      for: [
        'suffereing from mental illness & trying recover',
        'seeking better mental state',
        'suffering from depression & Anxiety'
      ]
    },
    {
      session: 'Session -01',
      name: 'Recovering From Mental Illness',
      author: 'Dr.  Roger Gaalant',
      runtime: '2 hrs 34 mins',
      lectureCount: 6,
      objective: [
        'How to cope with depression  & Anxiety',
        'How to meditationn & yoga helps in reaching peaceful mind state',
        'How to view & fight with Negative thoughts  &Vibes'
      ],
      for: [
        'suffereing from mental illness & trying recover',
        'seeking better mental state',
        'suffering from depression & Anxiety'
      ]
    },
    {
      session: 'Session -01',
      name: 'Recovering From Mental Illness',
      author: 'Dr.  Roger Gaalant',
      runtime: '2 hrs 34 mins',
      lectureCount: 6,
      objective: [
        'How to cope with depression  & Anxiety',
        'How to meditationn & yoga helps in reaching peaceful mind state',
        'How to view & fight with Negative thoughts  &Vibes'
      ],
      for: [
        'suffereing from mental illness & trying recover',
        'seeking better mental state',
        'suffering from depression & Anxiety'
      ]
    },
    {
      session: 'Session -01',
      name: 'Recovering From Mental Illness',
      author: 'Dr.  Roger Gaalant',
      runtime: '2 hrs 34 mins',
      lectureCount: 6,
      objective: [
        'How to cope with depression  & Anxiety',
        'How to meditationn & yoga helps in reaching peaceful mind state',
        'How to view & fight with Negative thoughts  &Vibes'
      ],
      for: [
        'suffereing from mental illness & trying recover',
        'seeking better mental state',
        'suffering from depression & Anxiety'
      ]
    }
  ];
  useFetchCourse();
  const { courses } = useStoreState((actions: any) => actions.adminCourses);

  return (
    <Box>
      <Box
        display={'flex'}
        alignItems={'center'}
        justifyContent={'space-between'}
        mb={'46px'}
      >
        <StyledTypo>Glider Online courses</StyledTypo>
        <StyledSelect
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={10}
          onChange={() => {}}
          sx={{ width: '240px', height: '51px' }}
        >
          <MenuItem value={10}>All type</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </StyledSelect>
      </Box>
      <CardList card={CourseCard} list={courses} />
    </Box>
  );
}
