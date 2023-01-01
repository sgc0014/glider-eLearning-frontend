import {
  BoxProps,
  Button,
  Checkbox,
  CircularProgress,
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
import { useStoreActions, useStoreState } from 'easy-peasy';
import { isEmpty } from 'lodash';
import VideoSection from './components/VideoSection';
import QuizSection from './components/QuizSection';
import PdfSection from './components/pdfSection';
import Link from 'next/link';
import { useMutation } from '@tanstack/react-query';
import { userLessonUpdate } from 'api/api';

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
  const [loading, setLoading] = React.useState(true);

  const [selectedLessons, setSelectedLessons] = React.useState<any>(null);
  const [selectedChapter, setSelectedChapter] = React.useState<any>(null);

  const videoPlayer = React.useRef();
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const router = useRouter();
  const courseId = router.query.slug;

  const { isLoading } = useFetchCourseDetails({ courseId: courseId });
  const { openAlert } = useStoreActions((actions: any) => actions.alert);

  const { course } = useStoreState((state: any) => state.courses);

  const { userProfile } = useStoreState((state: any) => state.auth);

  const lessonUpdate: any = useMutation({
    mutationFn: (params) => {
      return userLessonUpdate(params);
    }
  });

  React.useEffect(() => {
    if (
      !isEmpty(course) &&
      !isEmpty(course.chapters) &&
      !isEmpty(course.chapters[0].lessons)
    ) {
      setSelectedLessons(course.chapters[0].lessons[0]);

      setNotes(course.chapters[0].lessons[0]?.notes);

      setLoading(false);
    }
  }, [course]);
  const handleSaveNotes = () => {
    lessonUpdate.mutate(
      {
        courseId: course?.id,

        chapterId: selectedChapter?.id,

        lessonId: selectedLessons?.id,

        notes: notes
      },
      {
        onSuccess: (data: any) => {
          openAlert({
            severity: 'success',
            message: 'Note saved.'
          });
        },
        onError: (data: any) => {
          console.log(data);
          openAlert({
            severity: 'error',
            message: 'Something went wrong'
          });
        }
      }
    );
  };
  if (loading) {
    return (
      <Box
        height={'75vh'}
        display={'flex'}
        justifyContent={'center'}
        alignItems={'center'}
      >
        <CircularProgress />
      </Box>
    );
  }

  const parsedAttachment =
    selectedLessons?.video?.attachment &&
    typeof selectedLessons?.video?.attachment === 'string'
      ? JSON.parse(selectedLessons?.video?.attachment)
      : selectedLessons?.video?.attachment;
  return (
    <NewWrapper display={'flex'} gap={'10px'}>
      <Box flex={'70%'} width={'100%'}>
        {selectedLessons && selectedLessons?.type === 'quiz' ? (
          <QuizSection
            selectedLessons={selectedLessons}
            setSelectedLessons={setSelectedLessons}
          />
        ) : selectedLessons && selectedLessons?.type === 'video' ? (
          <VideoSection
            selectedLessons={selectedLessons}
            setSelectedLessons={setSelectedLessons}
            lessonUpdate={lessonUpdate}
            selectedChapter={selectedChapter}
          />
        ) : (
          <PdfSection
            selectedLessons={selectedLessons}
            setSelectedLessons={setSelectedLessons}
          />
        )}
      </Box>
      <Box flex={'30%'}>
        {course?.chapters &&
          course.chapters.map((chapter: any) => (
            <CollapseCard
              setSelectedLessons={setSelectedLessons}
              chapter={chapter}
              key={chapter?.id}
              selectedLessons={selectedLessons}
              setSelectedChapter={setSelectedChapter}
              course={course}
              setNotes={setNotes}
            />
          ))}
      </Box>
      <StyledBox2 p={'0 26px'} border={'1px solid rgba(0, 0, 0, 0.1)'}>
        <Box sx={{ width: '100%' }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs
              value={value}
              onChange={handleChange}
              aria-label="basic tabs example"
              variant="scrollable"
            >
              <StyledTab label="Lecture Notes" />
              {<StyledTab label="About Instructor" />}
              {<StyledTab label="Lecture Handouts" />}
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
                onClick={handleSaveNotes}
              >
                Save Notes
              </Button>
            </Box>
          </TabPanel>

          <TabPanel value={value} index={1}>
            <Box display={'flex'} flexDirection="column" gap={'15px'}>
              {course?.instructors &&
                course?.instructors.map((person: any) => (
                  <Box key={person?.id} display={'flex'} flexDirection="column">
                    <Box display={'flex'} gap={'10px'}>
                      <Typography>Name:</Typography>
                      <Typography>{person?.name}</Typography>
                    </Box>
                    <Box display={'flex'} gap={'10px'}>
                      <Typography>Email:</Typography>
                      <Typography>{person?.email}</Typography>
                    </Box>
                  </Box>
                ))}
            </Box>
          </TabPanel>
          <TabPanel value={value} index={2}>
            <Box display={'flex'} flexDirection={'column'} gap={'10px'}>
              {parsedAttachment &&
                parsedAttachment.map((attachment: any, index: any) => (
                  <Link key={index} href={attachment?.url ?? '/'} passHref>
                    <a target="_blank" rel="noopener noreferrer">
                      <Button>
                        {attachment?.filename ?? 'Download Lecture Notes'}
                      </Button>
                    </a>
                  </Link>
                ))}
            </Box>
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
