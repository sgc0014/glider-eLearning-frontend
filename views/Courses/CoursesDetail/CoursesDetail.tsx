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
import { groupBy, isEmpty } from 'lodash';
import VideoSection from './components/VideoSection';
import QuizSection from './components/QuizSection';
import PdfSection from './components/pdfSection';
import Link from 'next/link';
import { useMutation, useQuery } from '@tanstack/react-query';
import { fetchUserCourseDetails, userLessonUpdate } from 'api/api';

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

  const [selectedCourse, setSelectedCourse] = React.useState<any>(null);
  const [selectedLessons, setSelectedLessons] = React.useState<any>(null);
  const [selectedChapter, setSelectedChapter] = React.useState<any>(null);

  const videoPlayer = React.useRef();
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const router = useRouter();
  const courseId: any = router.query.slug;

  const { isLoading } = useFetchCourseDetails({ courseId: courseId });
  const { openAlert } = useStoreActions((actions: any) => actions.alert);

  const { course } = useStoreState((state: any) => state.courses);

  const { userProfile } = useStoreState((state: any) => state.auth);

  const lessonUpdate: any = useMutation({
    mutationFn: (params) => {
      return userLessonUpdate(params);
    }
  });

  const { data: userCourseInfo } = useQuery({
    queryFn: () => {
      return fetchUserCourseDetails(courseId);
    },

    enabled:
      course && !isEmpty(courseId) && String(courseId) !== String(course?.id),
    refetchOnWindowFocus: false
  });

  React.useEffect(() => {
    if (!isEmpty(course)) {
      let newCourse = course;
      if (userCourseInfo) {
        const newChapters = newCourse.chapters.map((chapter: any) => {
          const newLesson = chapter.lessons.map((lesson: any) => {
            const exist = userCourseInfo?.lesson.find(
              (el: any) => el?.lessonId === lesson?.id
            );
            let prefillId = exist?.id;
            delete exist?.id;
            console.log(
              'prefill',
              {
                ...lesson,
                ...exist,
                prefillId
              },
              exist
            );
            return {
              ...lesson,
              ...exist,
              prefillId
            };
          });
          const newLessonQuiz = newLesson.map((lesson: any) => {
            let finalQuiz = lesson?.quiz;
            const exist = userCourseInfo?.quiz.find(
              (el: any) => el?.quizId === lesson?.quizId
            );
            let quizComplete = false;

            if (exist) {
              let newQuestion = finalQuiz.questions.map((oldquestion: any) => {
                const qnData = exist.question.find(
                  (el: any) => el?.questionId === oldquestion?.id
                );
                let selectedAnswer: any = [];
                console.log('qnData', qnData, oldquestion?.id);

                if (qnData) {
                  selectedAnswer = JSON.parse(qnData?.answer) ?? [];
                  quizComplete = true;
                }
                return {
                  ...oldquestion,
                  userAnswer: oldquestion?.answers.filter((ans: any) =>
                    selectedAnswer?.includes(ans?.id)
                  )
                };
              });
              finalQuiz['questions'] = newQuestion;
              finalQuiz['quizComplete'] = quizComplete;
            }
            lesson['quiz'] = finalQuiz;

            return lesson;
          });
          console.log('newLessonQuiz', newLessonQuiz);
          return {
            ...chapter,
            lessons: newLessonQuiz
          };
        });
        newCourse['chapters'] = newChapters;
      }

      console.log('finalllll', newCourse);

      setSelectedCourse(newCourse);
    }
  }, [course, userCourseInfo]);
  console.log('selectedCourse', selectedCourse, selectedLessons, notes);
  React.useEffect(() => {
    if (
      !isEmpty(selectedCourse) &&
      !isEmpty(selectedCourse.chapters) &&
      !isEmpty(selectedCourse.chapters[0].lessons)
    ) {
      if (!selectedLessons) {
        setSelectedLessons(selectedCourse.chapters[0].lessons[0]);

        setNotes(selectedCourse.chapters[0].lessons[0]?.notes);
      }

      setLoading(false);
    }
  }, [selectedCourse]);
  const handleSaveNotes = () => {
    lessonUpdate.mutate(
      {
        courseId: selectedCourse?.id,

        chapterId: selectedChapter?.id,

        lessonId: selectedLessons?.id,

        notes: notes,
        id: selectedLessons?.prefillId ?? null,
        isCompleted: selectedLessons?.completed ?? false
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
            userCourseInfo={userCourseInfo}
            chapter={selectedChapter}
          />
        ) : selectedLessons && selectedLessons?.type === 'video' ? (
          <VideoSection
            selectedLessons={selectedLessons}
            setSelectedLessons={setSelectedLessons}
            lessonUpdate={lessonUpdate}
            selectedChapter={selectedChapter}
            notes={notes}
            setNotes={setNotes}
          />
        ) : (
          <PdfSection
            selectedLessons={selectedLessons}
            setSelectedLessons={setSelectedLessons}
          />
        )}
      </Box>
      <Box flex={'30%'}>
        {selectedCourse?.chapters &&
          selectedCourse.chapters.map((chapter: any) => (
            <CollapseCard
              setSelectedLessons={setSelectedLessons}
              chapter={chapter}
              key={chapter?.id}
              selectedLessons={selectedLessons}
              setSelectedChapter={setSelectedChapter}
              course={selectedCourse}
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
              {selectedCourse?.instructors &&
                selectedCourse?.instructors.map((person: any) => (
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
