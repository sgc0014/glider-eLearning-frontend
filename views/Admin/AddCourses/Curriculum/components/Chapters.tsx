import {
  Box,
  Button,
  Card,
  Collapse,
  IconButton,
  Paper,
  Typography
} from '@mui/material';
import React from 'react';
import AddIcon from '@mui/icons-material/Add';
import { uniqueId } from 'lodash';
import VideocamIcon from '@mui/icons-material/Videocam';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import Image from 'next/image';
interface IProps {
  values: any;
  item: any;
  setActiveChapter: any;
  index: any;
  setActiveLesson: any;
  setFieldValue: any;
  setActiveLessonType: any;
}
function Chapters({
  values,
  item,
  setActiveChapter,
  index,
  setActiveLesson,
  setFieldValue,
  setActiveLessonType
}: IProps) {
  const chapterRef: any = React.useRef(null);
  const [initialLoad, setInitialLoad] = React.useState(false);
  // React.useEffect(() => {
  //   if (chapterRef && initialLoad) {
  //     //only scroll to bottom when pressed add lesson and not on inital load
  //     chapterRef.current.scrollTop = chapterRef.current.scrollHeight;
  //   }
  //   if (!initialLoad) {
  //     setInitialLoad(true);
  //   }
  // }, [values.lessons, chapterRef]);

  const [collapse, setCollapse] = React.useState(false);

  const handleChange = () => {
    setCollapse((prev) => !prev);
  };

  return (
    <Paper
      sx={{
        boxShadow: '0 2px 2px 0 rgb(0 0 0 / 10%), 0 1px 3px 0 rgb(0 0 0 / 6%)'
      }}
    >
      <Card
        key={item?.id}
        elevation={0}
        ref={chapterRef}
        sx={{
          borderRadius: '10px',
          // minHeight: '132px',
          padding: '20px 20px 20px 20px',
          overflow: 'auto'
          // height: '190px'
        }}
      >
        <Box
          width={'100%'}
          height="100%"
          display={'flex'}
          flexDirection={'column'}
          justifyContent={'space-between'}
        >
          <Box
            display={'flex'}
            alignItems={'center'}
            justifyContent={'space-between'}
            sx={{ cursor: 'pointer' }}
          >
            <Box
              display={'flex'}
              alignItems={'center'}
              justifyContent={'space-between'}
              sx={{ cursor: 'pointer' }}
              onClick={() => setActiveChapter(index)}
              flex={1}
            >
              <Typography fontWeight={600}>
                {item?.title ? item?.title : `Chapter ${index + 1}`}
              </Typography>
              <Typography>{item?.isCreate ? 'Draft' : ''}</Typography>
            </Box>
            <IconButton onClick={handleChange}>
              <KeyboardArrowDownIcon
                sx={{
                  transform: collapse ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'all .5s'
                }}
              />
            </IconButton>
          </Box>

          <Collapse in={collapse} unmountOnExit>
            <Box display={'flex'} flexDirection={'column'}>
              {values?.lessons &&
                values?.lessons
                  .filter((elem: any) => elem.chapterId === item.id)
                  .map((lesson: any, i: any) => (
                    <Button
                      sx={{
                        border: '1px solid #CACCD6',
                        marginTop: '10px',
                        cursor: 'pointer',
                        justifyContent: 'start'
                      }}
                      key={lesson?.id}
                      onClick={() => {
                        // setFieldValue('activeLesson', i);
                        const lessonIndex = values?.lessons.findIndex(
                          (elem: any) => elem.id === lesson.id
                        );
                        lessonIndex !== -1 && setActiveLesson(lessonIndex);
                        setActiveLessonType(values?.lessons[lessonIndex]?.type);
                        setActiveChapter(null);
                      }}
                    >
                      <Card sx={{ background: 'transparent', width: '100%' }}>
                        <Box
                          display={'flex'}
                          justifyContent={'start'}
                          flexDirection={'column'}
                          textAlign={'left'}
                          mb={'10px'}
                        >
                          <Typography textTransform={'capitalize'}>
                            {!lesson?.type
                              ? 'Lesson'
                              : lesson?.video
                              ? lesson?.video?.title
                              : lesson?.pdf
                              ? lesson?.pdf.title
                              : lesson?.quiz
                              ? lesson?.quiz?.title
                              : 'Lesson'}
                          </Typography>
                          <Box
                            display={'flex'}
                            justifyContent={'space-between'}
                            mt={'10px'}
                            width={'100%'}
                          >
                            {lesson?.type ? (
                              <Image
                                src={
                                  lesson?.type === 'video'
                                    ? '/images/video.svg'
                                    : lesson?.type === 'pdf'
                                    ? '/images/pdf.svg'
                                    : '/images/quiz.svg'
                                }
                                width={'25px'}
                                height={'20px'}
                                alt={'video'}
                              />
                            ) : (
                              <div />
                            )}
                            {!lesson?.type ||
                            (lesson?.type === 'video' &&
                              !lesson?.video?.videoUrl) ||
                            (lesson?.type === 'pdf' &&
                              !lesson?.pdf?.attachment) ||
                            (lesson?.type === 'quiz' &&
                              !lesson?.quiz?.questions[0]?.question?.length) ? (
                              <Typography
                                sx={{
                                  background: '#d83232',
                                  color: '#fff',
                                  padding: '2px',
                                  borderRadius: '4px',
                                  fontSize: '11px'
                                }}
                                textTransform={'capitalize'}
                              >
                                No content
                              </Typography>
                            ) : lesson?.isCreate ? (
                              <Typography
                                sx={{
                                  background: '#ff7e40',
                                  color: '#fff',
                                  padding: '2px',
                                  borderRadius: '4px',
                                  fontSize: '11px'
                                }}
                                textTransform={'capitalize'}
                              >
                                Draft
                              </Typography>
                            ) : (
                              <div />
                            )}
                          </Box>
                        </Box>
                      </Card>
                    </Button>
                  ))}
            </Box>
            {!item.isCreate && (
              <Box bgcolor={'white'} p={'10px 0'}>
                <Button
                  startIcon={<AddIcon />}
                  sx={{ borderRadius: '0', width: '166px' }}
                  variant={'contained'}
                  onClick={() => {
                    setFieldValue('lessons', [
                      ...values.lessons,
                      {
                        id: 'lesson' + uniqueId(),
                        type: null,
                        orderNo: values.lessons.length + 1,
                        chapterId: item?.id,
                        isCreate: true
                      }
                    ]);
                    setActiveLesson(values.lessons.length);
                    setActiveChapter(null);
                  }}
                >
                  ADD LESSON
                </Button>
              </Box>
            )}
          </Collapse>
        </Box>
      </Card>
    </Paper>
  );
}

export default Chapters;
