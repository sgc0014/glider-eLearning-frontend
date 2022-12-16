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
function VideoSection({ selectedLessons, setSelectedLessons }: any) {
  const [value, setValue] = React.useState(0);
  const [notes, setNotes] = React.useState('');
  const videoPlayer = React.useRef();
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const router = useRouter();
  const courseId = router.query.slug;

  useFetchCourseDetails({ courseId: courseId });
  const { openAlert } = useStoreActions((actions: any) => actions.alert);

  const { chapters, course } = useStoreState((state: any) => state.courses);
  React.useEffect(() => {
    if (
      !isEmpty(course) &&
      !isEmpty(course.chapters) &&
      !isEmpty(course.chapters[0].lessons) &&
      !isEmpty(course.chapters[0].lessons[0].video) &&
      !isEmpty(course.chapters[0].lessons[0].video?.videoUrl)
    ) {
      setSelectedLessons(course.chapters[0].lessons[0]);
    }
    const localNote = localStorage.getItem('savedNote');

    const savedNote =
      localNote && typeof localNote === 'string' ? JSON.parse(localNote) : [];
    const noteExists = savedNote.findIndex((el: any) => el?.id === courseId);
    if (noteExists !== -1) {
      setNotes(savedNote[noteExists].note);
    }
  }, [course]);
  const handleSaveNotes = () => {
    const localNote = localStorage.getItem('savedNote');
    const savedNote =
      localNote && typeof localNote === 'string' ? JSON.parse(localNote) : [];
    const noteExists = savedNote.findIndex((el: any) => el?.id === courseId);
    if (noteExists !== -1) {
      savedNote[noteExists].note = notes;
    } else {
      savedNote.push({
        id: courseId,
        note: notes
      });
    }
    localStorage.setItem('savedNote', JSON.stringify(savedNote));
    openAlert({
      severity: 'success',
      message: 'Note saved.'
    });
  };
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
              {!isEmpty(course?.instructors) && (
                <StyledTab label="About Instructor" />
              )}
              {!isEmpty(selectedLessons?.video?.attachment) && (
                <StyledTab label="Lecture Handouts" />
              )}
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
            {selectedLessons?.video?.attachment && (
              <Link
                href={
                  isArray(selectedLessons?.video?.attachment)
                    ? selectedLessons?.video?.attachment[0]
                    : selectedLessons?.video?.attachment.includes('https')
                    ? selectedLessons?.video?.attachment
                    : process.env.IMAGE_URL + selectedLessons?.video?.attachment
                }
                passHref
              >
                <a target="_blank" rel="noopener noreferrer">
                  <Button>
                    {selectedLessons?.video?.fileName ??
                      'Download Lecture Notes'}
                  </Button>
                </a>
              </Link>
            )}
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
