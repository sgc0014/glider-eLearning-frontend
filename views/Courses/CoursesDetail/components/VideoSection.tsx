import {
  BoxProps,
  Button,
  Divider,
  styled,
  Tab,
  TabProps,
  Tabs,
  TextField,
  TextFieldProps,
  Typography,
  TypographyProps
} from '@mui/material';
import { Box } from '@mui/system';
import { useQuery } from '@tanstack/react-query';
import { fetchUserCourseDetails } from 'api/api';
import { useStoreActions, useStoreState } from 'easy-peasy';
import useFetchCourseDetails from 'hooks/useFetchCourseDetails';
import { isArray, isEmpty } from 'lodash';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { Fragment } from 'react';
import ReactPlayer from 'react-player';

const StyledBox1 = styled(Box)<BoxProps>(({ theme }) => ({
  [theme.breakpoints.down(768)]: {
    display: 'none'
  }
}));

const StyledTypo = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '20px',
  lineHeight: '24.2px',
  fontWeight: '700',
  color: theme.palette.common.white
}));
const StyledBox = styled(Box)<BoxProps>(({ theme }) => ({
  background: theme.palette.primary.main,
  padding: '17px 20px'
}));
const StyledTypo2 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '15px',
  lineHeight: '18.15px',
  fontWeight: '400',
  color: theme.palette.common.white
}));
const StyledTypo1 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '18px',
  lineHeight: '27px',
  fontWeight: '600',
  color: theme.palette.common.white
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
function VideoSection({
  selectedLessons,
  setSelectedLessons,
  lessonUpdate,
  selectedChapter
}: any) {
  const [value, setValue] = React.useState(0);
  const [notes, setNotes] = React.useState('');
  const [selectedCourse, setSelectedCourse] = React.useState<any>(null);

  const videoPlayer = React.useRef();
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const router = useRouter();
  const courseId :any= router.query.slug;

  useFetchCourseDetails({ courseId: courseId });
  const { openAlert } = useStoreActions((actions: any) => actions.alert);

  const { chapters, course } = useStoreState((state: any) => state.courses);

  const { data: userCourseInfo } = useQuery({
    queryFn: () => {
      return fetchUserCourseDetails(courseId);
    },

    enabled:
      course && !isEmpty(courseId) && String(courseId) !== String(course?.id),
    refetchOnWindowFocus: false
  });

  // React.useEffect(() => {
  //   if (!isEmpty(course) && userCourseInfo) {
  //     let newCourse = course;
  //     const newChapters = newCourse.chapters.map((chapter: any) => {
  //       const newLesson = chapter.lessons.map((lesson: any) => {
  //         const exist = userCourseInfo?.lesson.find(
  //           (el: any) => el?.lessonId === lesson?.id
  //         );
  //         delete exist?.id
  //         return {
  //           ...lesson,
  //           ...exist
  //         };
  //       });
  //       return {
  //         ...chapter,
  //         lessons: newLesson
  //       };
  //     });
  //     newCourse['chapters'] = newChapters;
  //     console.log('finalllll', newCourse);

  //     setSelectedCourse(newCourse);
  //   }
  // }, [course, userCourseInfo]);
  // React.useEffect(() => {
  //   if (
  //     !isEmpty(selectedCourse) &&
  //     !isEmpty(selectedCourse.chapters) &&
  //     !isEmpty(selectedCourse.chapters[0].lessons)
  //   ) {
  //     setSelectedLessons(selectedCourse.chapters[0].lessons[0]);

  //     setNotes(selectedCourse.chapters[0].lessons[0]?.notes);

  //   }
  // }, [selectedCourse]);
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

  const parsedAttachment =
    selectedLessons?.video?.attachment &&
    typeof selectedLessons?.video?.attachment === 'string'
      ? JSON.parse(selectedLessons?.video?.attachment)
      : selectedLessons?.video?.attachment;

  return (
    <Fragment>
      <Box
        display={'flex'}
        sx={{
          marginBottom: {
            xs: '28px',
            md: '126px',
            lg: '126px'
          }
        }}
      >
        <Box width={'100%'} sx={{ aspectRatio: '16/9' }}>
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
                  ? selectedLessons?.video?.videoUrl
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
          <StyledBox
            sx={{ display: { xs: 'none', md: 'block' } }}
            width={'100%'}
            height={'111px'}
          >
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
      </StyledBox1>
    </Fragment>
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
export default VideoSection;
