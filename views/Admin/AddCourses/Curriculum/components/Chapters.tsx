import { Box, Button, Card, Paper, Typography } from '@mui/material';
import React from 'react';
import AddIcon from '@mui/icons-material/Add';
import { uniqueId } from 'lodash';

interface IProps {
  values: any;
  item: any;
  setActiveChapter: any;
  index: any;
  setActiveLesson: any;
  setFieldValue: any;
}
function Chapters({
  values,
  item,
  setActiveChapter,
  index,
  setActiveLesson,
  setFieldValue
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

  return (
    <Paper>
      <Card
        key={item?.id}
        elevation={0}
        ref={chapterRef}
        sx={{
          borderRadius: '10px',
          minHeight: '132px',
          padding: '23px 23px 8px 23px',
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
            onClick={() => setActiveChapter(index)}
          >
            <Typography>Draft</Typography>
            <Typography>
              {item?.title ? item?.title : `Chapter ${index + 1}`}
            </Typography>
          </Box>
          {values?.lessons &&
            values?.lessons
              .filter((elem: any) => elem.chapterId === item.id)
              .map((lesson: any, i: any) => (
                <Box mt={'10px'} mb={'10px'} key={lesson?.id}>
                  <Button
                    onClick={() => {
                      // setFieldValue('activeLesson', i);
                      const lessonIndex = values?.lessons.findIndex(
                        (elem: any) => elem.id === lesson.id
                      );
                      lessonIndex !== -1 && setActiveLesson(lessonIndex);
                      setActiveChapter(null);
                    }}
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
                  </Button>
                </Box>
              ))}
        </Box>
      </Card>
      {!item.isCreate && (
        <Box bgcolor={'white'} p={'10px'}>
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
            }}
          >
            ADD LESSON
          </Button>
        </Box>
      )}
    </Paper>
  );
}

export default Chapters;
