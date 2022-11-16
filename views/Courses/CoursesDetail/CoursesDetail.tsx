import {
  BoxProps,
  Button,
  Checkbox,
  Collapse,
  Divider,
  MenuItem,
  Select,
  SelectProps,
  Tab,
  TabProps,
  Tabs,
  TextField,
  TextFieldProps,
  Typography,
  TypographyProps
} from '@mui/material';
import { makeStyles, styled } from '@mui/material/styles';
import { Box } from '@mui/system';
import CardList from 'components/CardList';
import Image from 'next/image';
import ReactPlayer from 'react-player';
import CollapseCard from './components/collapseCard';
import React from 'react';
import { useRouter } from 'next/router';
import useFetchCourseDetails from 'hooks/useFetchCourseDetails';
import { useStoreState } from 'easy-peasy';
import { isEmpty } from 'lodash';

const StyledTypo = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '20px',
  lineHeight: '24.2px',
  fontWeight: '700',
  color: theme.palette.common.white
}));
const StyledTypo1 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '18px',
  lineHeight: '27px',
  fontWeight: '600',
  color: theme.palette.common.white
}));
const StyledTypo2 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '15px',
  lineHeight: '18.15px',
  fontWeight: '400',
  color: theme.palette.common.white
}));
const StyledBox = styled(Box)<BoxProps>(({ theme }) => ({
  background: theme.palette.primary.main,
  padding: '17px 20px'
}));
const StyledBox1 = styled(Box)<BoxProps>(({ theme }) => ({
  [theme.breakpoints.down(768)]: {
    display: 'none'
  }
}));
const StyledBox2 = styled(Box)<BoxProps>(({ theme }) => ({
  [theme.breakpoints.up(768)]: {
    display: 'none'
  }
}));
const NewWrapper = styled(Box)<BoxProps>(({ theme }) => ({
  [theme.breakpoints.down(768)]: {
    flexDirection: 'column'
  }
}));
const StyledTab = styled(Tab)<TabProps>(({ theme }) => ({
  fontFamily: 'Montserrat',
  fontSize: '15px',
  lineHeight: '18.29px',
  fontWeight: 700,
  padding: '44px'
}));
const StyledTextField = styled(TextField)<TextFieldProps>(({ theme }) => ({
  background: '#FAFBFC',
  borderRadius: '3px',
  color: '#494949',
  fontFamily: 'Hind'
}));
const StyledPlayer = styled(ReactPlayer)`
  .player-wrapper {
    position: relative;
    padding-top: 56.25%; /* 720 / 1280 = 0.5625 */
  }

  .react-player {
    position: absolute;
    top: 0;
    left: 0;
  }
`;
export default function Courses() {
  const [value, setValue] = React.useState(0);
  const [notes, setNotes] = React.useState('');
  const [selectedLessons, setSelectedLessons] = React.useState<any>(null);
  console.log(selectedLessons);
  const videoPlayer = React.useRef();
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const router = useRouter();
  const courseId = router.query.slug;

  useFetchCourseDetails({ courseId: courseId });

  const { chapters, course } = useStoreState(
    (state: any) => state.adminCourses
  );

  React.useEffect(() => {
    if (
      !isEmpty(course) &&
      !isEmpty(course.chapters) &&
      !isEmpty(course.chapters[0].lessons) &&
      !isEmpty(course.chapters[0].lessons[0].video[0]) &&
      !isEmpty(course.chapters[0].lessons[0].video[0].videoUrl)
    ) {
      setSelectedLessons(course.chapters[0].lessons[0]);
    }
  }, [course]);

  return (
    <NewWrapper display={'flex'} gap={'4px'}>
      <Box flex={'70%'} width={'100%'} >
        <Box display={'flex'} mb={'126px'}>
          <Box width={'100%'}>
            <StyledPlayer
              width="100%"
              height="100%"
              controls={true}
              onReady={() => console.log('onReady')}
              onStart={() => console.log('onStart')}
              onBuffer={() => console.log('onBuffer')}
              onSeek={(e) => console.log('onSeek', e)}
              onError={(e) => console.log('onError', e)}
              url={
                selectedLessons
                  ? selectedLessons.type === 'video'
                    ? selectedLessons?.video[0]?.videoUrl
                    : 'https://player.vimeo.com/video/76979871?h=8272103f6e'
                  : 'https://player.vimeo.com/video/76979871?h=8272103f6e'
              }
            />
            {/* <Box width={'100%'} height={'458px'} position={'relative'}>
              <Image
                layout="fill"
                src={'/images/test.png'}
                alt={'thumbnail'}
                objectFit={'cover'}
              />
            </Box> */}
            <StyledBox width={'100%'} height={'111px'}>
              <Box
                display={'flex'}
                justifyContent={'space-between'}
                alignItems={'center'}
              >
                <StyledTypo>{course?.title ?? ''}</StyledTypo>
                <Box display={'flex'} alignItems={'center'} gap={'20px'}>
                  <Image
                    src={'/images/clock.svg'}
                    width={'22px'}
                    height={'22px'}
                    alt={'icon'}
                  />
                  <StyledTypo1>15 days remaining</StyledTypo1>
                </Box>
              </Box>
              <Box
                display={'flex'}
                mt={'22px'}
                gap={'22px'}
                alignItems={'center'}
              >
                <StyledTypo2>Dr. Neil Nedley</StyledTypo2>
                <Divider
                  sx={{ width: '1px', height: '22px', background: '#fff' }}
                />
                <StyledTypo2>Session - 02</StyledTypo2>
                <Divider
                  sx={{ width: '1px', height: '22px', background: '#fff' }}
                />
                <StyledTypo2>Lecture - 02</StyledTypo2>
                <Divider
                  sx={{ width: '1px', height: '22px', background: '#fff' }}
                />
              </Box>
            </StyledBox>
          </Box>
        </Box>
        <StyledBox1 p={'31px 26px'} border={'1px solid rgba(0, 0, 0, 0.1)'}>
          <Box sx={{ width: '100%' }}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tabs
                value={value}
                onChange={handleChange}
                aria-label="basic tabs example"
              >
                <StyledTab label="Item One" />
                <StyledTab label="Item Two" />
                <StyledTab label="Item Three" />
              </Tabs>
            </Box>
            <TabPanel value={value} index={0}>
              <StyledTextField
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                fullWidth
                multiline
                minRows={10}
              />
              <Box mt={'50px'}>
                <Button
                  variant="contained"
                  sx={{ borderRadius: '6px', padding: '14px 40px' }}
                >
                  Save Notes
                </Button>
              </Box>
            </TabPanel>
            <TabPanel value={value} index={1}>
              Item Two
            </TabPanel>
            <TabPanel value={value} index={2}>
              Item Three
            </TabPanel>
          </Box>
        </StyledBox1>
      </Box>
      <Box flex={'30%'}>
        {course?.chapters &&
          course.chapters.map((chapter: any) => (
            <CollapseCard
              setSelectedLessons={setSelectedLessons}
              chapter={chapter}
              key={chapter?.id}
            />
          ))}
      </Box>
      <StyledBox2 p={'31px 26px'} border={'1px solid rgba(0, 0, 0, 0.1)'}>
        <Box sx={{ width: '100%' }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs
              value={value}
              onChange={handleChange}
              aria-label="basic tabs example"
            >
              <StyledTab label="Item One" />
              <StyledTab label="Item Two" />
              <StyledTab label="Item Three" />
            </Tabs>
          </Box>
          <TabPanel value={value} index={0}>
            <StyledTextField
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              fullWidth
              multiline
              minRows={10}
            />
            <Box mt={'50px'}>
              <Button
                variant="contained"
                sx={{ borderRadius: '6px', padding: '14px 40px' }}
              >
                Save Notes
              </Button>
            </Box>
          </TabPanel>
          <TabPanel value={value} index={1}>
            Item Two
          </TabPanel>
          <TabPanel value={value} index={2}>
            Item Three
          </TabPanel>
        </Box>
      </StyledBox2>
    </NewWrapper>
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
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}
