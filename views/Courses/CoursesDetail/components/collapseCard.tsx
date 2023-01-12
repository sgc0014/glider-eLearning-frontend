import {
  Box,
  BoxProps,
  Checkbox,
  Collapse,
  styled,
  Typography
} from '@mui/material';
import { TypographyProps } from '@mui/system';
import { useMutation } from '@tanstack/react-query';
import { userLessonUpdate } from 'api/api';
import { useStoreActions } from 'easy-peasy';
import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';

const StyledTypo3 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '16px',
  lineHeight: '19.15px',
  fontWeight: '700',
  color: theme.palette.common.black,
  opacity: 0.8,
  fontFamily: 'Montserrat'
}));
const StyledTypo4 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '12px',
  lineHeight: '19.15px',
  fontWeight: '400',
  color: theme.palette.common.black,
  opacity: 0.8
}));
const StyledTypo5 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '17.07px',
  fontWeight: '600',
  color: theme.palette.common.black,
  opacity: 0.8
}));
const StyledTypo6 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '12px',
  lineHeight: '19.21px',
  fontWeight: '400',
  color: theme.palette.common.black,
  opacity: 0.8
}));
const StyledBox = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'collapse'
})<any>(({ theme, collapse, active }) => ({
  background: active ? theme.palette.primary.main : 'transparent',
  ...(active && {
    '& > span >svg': {
      fill: '#fff'
    },
    '& > span ': {
      color: theme.palette.primary.main
    },
    '& >div >p': {
      color: '#fff',
      opacity: 1
    },
    '& >div>div >p': {
      color: '#fff',
      opacity: 0.8
    }
  }),
  '&:hover': {
    background: '#006453c9',
    cursor: 'pointer',
    '& > span >svg': {
      fill: '#fff'
    },
    '& > span ': {
      color: theme.palette.primary.main
    },
    '& >div >p': {
      color: '#fff',
      opacity: 1
    },
    '& >div>div >p': {
      color: '#fff',
      opacity: 0.8
    }
  }
}));

function CollapseCard({
  chapter,
  setSelectedLessons,
  selectedLessons,
  setSelectedChapter,
  course,
  setNotes,
  setSelectedCourse
}: any) {
  const [collapse, setCollapse] = React.useState(true);
  return (
    <Box minWidth={'381px'}>
      <Box
        height={'80px'}
        borderRadius={'4px'}
        sx={{ background: 'rgba(28, 137, 255, 0.05)', cursor: 'pointer' }}
        padding={'20px 24px'}
        onClick={() => setCollapse((prev) => !prev)}
      >
        <Box
          display={'flex'}
          justifyContent={'space-between'}
          alignItems={'center'}
        >
          <StyledTypo3>{chapter?.title ?? ''}</StyledTypo3>
          <Image
            src={'/images/arrow.svg'}
            width={'8px'}
            height={'14.67px'}
            alt={'img'}
          />
        </Box>

        <Box mt={'2px'}>
          <StyledTypo4>
            {(chapter?.lessons &&
              chapter?.lessons.filter((lesson: any) => lesson?.isCompleted)
                .length) ??
              0}
            /{chapter?.lessons && chapter?.lessons.length}
          </StyledTypo4>
        </Box>
      </Box>
      <Collapse in={collapse}>
        <Box display={'flex'} flexDirection={'column'}>
          {chapter?.lessons &&
            chapter?.lessons.map((lesson: any) => (
              <Chapter
                key={lesson?.index}
                lesson={lesson}
                collapse={collapse}
                setSelectedLessons={setSelectedLessons}
                selectedLessons={selectedLessons}
                chapter={chapter}
                setSelectedChapter={setSelectedChapter}
                course={course}
                setNotes={setNotes}
                setSelectedCourse={setSelectedCourse}
              />
            ))}
        </Box>
      </Collapse>
    </Box>
  );
}
export const Chapter = ({
  collapse,
  lesson,
  setSelectedLessons,
  selectedLessons,
  chapter,
  setSelectedChapter,
  course,
  setNotes,
  setSelectedCourse
}: any) => {
  const router = useRouter();

  const [completed, setCompleted] = useState(false);

  const { openAlert } = useStoreActions((actions: any) => actions.alert);
  const { updateLesson } = useStoreActions((actions: any) => actions.courses);

  useEffect(() => {
    if (lesson) {
      setCompleted(lesson?.isCompleted);
    }
  }, [lesson]);

  const lessonUpdate: any = useMutation({
    mutationFn: (params) => {
      return userLessonUpdate(params);
    }
  });
  console.log(course, 'lesson');

  const handleCompleted = (id: any) => {
    setCompleted(!completed);

    lessonUpdate.mutate(
      {
        courseId: course?.id,
        chapterId: chapter?.id,
        lessonId: id,
        isCompleted: !completed,
        id: selectedLessons?.prefillId ?? null
      },
      {
        onSuccess: (data: any) => {
          const oldCourse = course;
          const chapterIndex = oldCourse.chapters.findIndex(
            (el: any) => el.id === chapter?.id
          );
          if (chapterIndex !== -1) {
            const lessonIndex = oldCourse.chapters[
              chapterIndex
            ].lessons.findIndex((el: any) => el.id === id);

            if (lessonIndex !== -1) {
              oldCourse.chapters[chapterIndex].lessons[lessonIndex] = {
                ...lesson,
                isCompleted: !completed,
                id: selectedLessons?.prefillId ?? null
              };
            }
          }
          setSelectedCourse({ ...oldCourse });
        },
        onError: (data: any) => {
          openAlert({
            severity: 'error',
            message: 'Something went wrong'
          });
        }
      }
    );
  };

  return (
    <StyledBox
      collapse={collapse}
      display={'flex'}
      justifyContent={'space-between'}
      alignItems={'start'}
      gap={'23px'}
      p={'18px'}
      active={lesson?.id === selectedLessons?.id}
      onClick={() => {
        setSelectedChapter(chapter);
        console.log('selectedLessonsselectedLessons', lesson);
        setNotes(lesson.notes);
        // if (!lesson?.isCompleted) {
        //   handleCompleted(lesson?.id);
        // }
        setSelectedLessons(lesson);
      }}
    >
      <Checkbox
        color={'primary'}
        checked={completed ?? false}
        value={completed}
        onChange={() => handleCompleted(lesson?.id)}
      />
      <Box flex={'70%'} display={'flex'} flexDirection={'column'} gap={'9px'}>
        <StyledTypo5>
          {lesson?.type === 'video'
            ? lesson?.video?.title
            : lesson?.type === 'quiz'
            ? lesson?.quiz?.title
            : lesson?.pdf?.title
            ? lesson?.pdf?.title
            : ''}
        </StyledTypo5>
        {/* <Box display={'flex'} gap={'6px'}>
          <Image
            src={'/images/playIcon.svg'}
            width={'11px'}
            height={'11px'}
            alt={'img'}
          />
          <StyledTypo6>5 min</StyledTypo6>
        </Box> */}
      </Box>
    </StyledBox>
  );
};
export default CollapseCard;
