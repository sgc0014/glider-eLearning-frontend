import AddIcon from '@mui/icons-material/Add';
import {
  Box,
  Button,
  Card,
  Grid,
  styled,
  Typography,
  TypographyProps
} from '@mui/material';
import { Field, FieldArray, Form, Formik } from 'formik';
import Image from 'next/image';
import React from 'react';
import Pdf from './components/Pdf';
import Video from './components/Video';
import Wrapper from './components/Wrapper';

import { TextField } from 'formik-mui';
import { isEmpty, orderBy, uniqueId } from 'lodash';
import { useRouter } from 'next/router';
import { useStoreActions, useStoreState } from 'easy-peasy';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  createChapter,
  createLesson,
  deleteLesson,
  updateChapter,
  updateLesson
} from 'api/api';
import useFetchChapter from 'hooks/useFetchChapter';
import useFetchCourseDetails from 'hooks/useFetchCourseDetails';
import * as Yup from 'yup';

const StyledTypo = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '17px',
  fontWeight: '600',
  fontFamily: 'Inter'
}));
const StyledTypo1 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '17px',
  fontWeight: '400',
  fontFamily: 'Inter',
  color: theme.palette.common.black,
  textTransform: 'capitalize'
}));
function Curriculum() {
  const router = useRouter();
  const courseId = router.query.slug;

  const { chapters, course } = useStoreState(
    (state: any) => state.adminCourses
  );
  const { lessonDeleteSuccess, lessonsCreateSuccess, chapterCreateSuccess } =
    useStoreActions((actions: any) => actions.adminCourses);

  const chapterMutation: any = useMutation({
    mutationFn: (params: any) => {
      console.log(params);
      if (params?.isCreate) {
        return createChapter(params);
      }
      return updateChapter(params);
    }
  });

  const lessonMutation: any = useMutation({
    mutationFn: (params: any) => {
      if (params?.isCreate) {
        return createLesson(params);
      }
      return updateLesson(params);
    },
    onSuccess: (data: any) => {
      console.log('data', data);
      data['isCreate'] = false;
      lessonsCreateSuccess(data);
      queryClient.invalidateQueries({ queryKey: ['fetchCourseDetails'] });
    }
  });
  const queryClient = useQueryClient();
  const deleteLessonMutation: any = useMutation({
    mutationFn: (params: any) => {
      console.log('params', params);

      return deleteLesson(params);
    },
    onSuccess: (data: any) => {
      console.log('ds');
      lessonDeleteSuccess(data);
      queryClient.invalidateQueries({ queryKey: ['fetchCourseDetails'] });
    }
  });

  const [activeChapter, setActiveChapter] = React.useState<number | null>(0);
  const [activeLesson, setActiveLesson] = React.useState<number>(0);

  return (
    <Formik
      initialValues={{
        chapters: [
          {
            id: 'course' + uniqueId() + uniqueId(),
            title: 'Untitled Chapter 1',
            orderNo: 1,
            lessons: [],
            isCreate: true
          }
        ],
        lessons: []
      }}
      validationSchema={Yup.object({
        chapters: Yup.array().of(
          Yup.object().shape({
            title: Yup.string()
              .required('Title is required')
              .max(160, 'Maximum 160 characters allowed')
          })
        )
      })}
      onSubmit={(values, { setSubmitting, setFieldValue }) => {
        if (activeChapter !== null) {
          let oldChapters = values.chapters;
          console.log(activeChapter, oldChapters);
          chapterMutation.mutate(
            {
              courseId: courseId,
              orderNo: oldChapters[activeChapter].orderNo,
              title: oldChapters[activeChapter].title,
              isCreate: oldChapters[activeChapter].isCreate,
              id: oldChapters[activeChapter].isCreate
                ? null
                : oldChapters[activeChapter].id
            },
            {
              onSuccess: (data: any) => {
                console.log('success', data);
                oldChapters[activeChapter].isCreate = false;
                oldChapters[activeChapter].id = data.id;

                setFieldValue('chapters', oldChapters);
              }
            }
          );

          setActiveChapter(null);
        } else {
          let oldLessons: any = values.lessons;

          lessonMutation.mutate({
            chapterId: oldLessons[activeLesson].chapterId,
            orderNo: oldLessons[activeLesson].orderNo,
            title: oldLessons[activeLesson].title,
            isCreate: oldLessons[activeLesson].isCreate,
            id: oldLessons[activeLesson].isCreate
              ? null
              : oldLessons[activeLesson].id,
            video: oldLessons[activeLesson].video ?? null,
            pdf: oldLessons[activeLesson].pdf ?? null,
            type: oldLessons[activeLesson].type ?? null
          });
        }
        setSubmitting(false);
      }}
    >
      {({ values, setFieldValue, submitForm, errors }) => {
        console.log('test ===>', values, errors);

        // eslint-disable-next-line react-hooks/rules-of-hooks
        React.useEffect(() => {
          console.log('course', course);

          if (!isEmpty(course) && !isEmpty(course.chapters)) {
            let newChapters = course.chapters.map((item: any) => {
              item['isCreate'] = false;

              return item;
            });

            setFieldValue('chapters', orderBy(newChapters, ['orderNo']));

            let allLessons: any = [];

            course.chapters.forEach((item: any) => {
              allLessons = [...allLessons, ...item.lessons];
            });
            let newLessons = allLessons.map((item: any) => {
              item['isCreate'] = false;

              return {
                ...item,
                video: item?.type === 'video' ? item?.video[0] : null
                // pdf: item?.type === 'pdf' ? item?.pdf[0] : null
              };
            });

            setFieldValue('lessons', orderBy(newLessons, ['orderNo']));
          } else {
            setFieldValue(
              'chapters',

              [
                {
                  id: uniqueId(),
                  title: 'Untitled Chapter 1',
                  orderNo: 1,
                  lessons: [],
                  isCreate: true
                }
              ]
            );
          }
        }, [course]);
        const handleDelete = (data: any) => {
          if (data.isCreate) {
            lessonDeleteSuccess(data);
          } else {
            deleteLessonMutation.mutate({ id: data?.id });
          }
        };
        return (
          <Form>
            <FieldArray
              name="chapters"
              render={(arrayHelpers) => (
                <div>
                  <Box display={'flex'}>
                    <Box
                      borderRight={'1px solid #E0E0E0'}
                      flex={0.4}
                      display={'flex'}
                      flexDirection={'column'}
                      sx={{ minWidth: '34%' }}
                    >
                      <Box
                        p={'25px 50px 20px 20px'}
                        display={'flex'}
                        flexDirection={'column'}
                        gap={'10px'}
                        height={'387px'}
                        overflow={'auto'}
                      >
                        {values.chapters.map((item: any, index: any) => (
                          <Card
                            key={item?.id}
                            elevation={0}
                            sx={{
                              borderRadius: '10px',
                              minHeight: '132px',
                              padding: '23px',
                              overflow: 'auto'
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
                                  {item?.title
                                    ? item?.title
                                    : `Chapter ${index + 1}`}
                                </Typography>
                              </Box>
                              {values?.lessons &&
                                values?.lessons
                                  .filter(
                                    (elem: any) => elem.chapterId === item.id
                                  )
                                  .map((lesson: any, i) => (
                                    <Box
                                      mt={'10px'}
                                      mb={'10px'}
                                      key={lesson?.id}
                                    >
                                      <Button
                                        onClick={() => {
                                          // setFieldValue('activeLesson', i);
                                          const lessonIndex =
                                            values?.lessons.findIndex(
                                              (elem: any) =>
                                                elem.id === lesson.id
                                            );
                                          lessonIndex !== -1 &&
                                            setActiveLesson(lessonIndex);
                                          setActiveChapter(null);
                                        }}
                                      >
                                        <Typography
                                          textTransform={'capitalize'}
                                        >
                                          {!lesson?.type
                                            ? 'Lesson' + ' ' + (i + 1)
                                            : lesson?.video
                                            ? lesson?.video?.title
                                            : lesson?.pdf
                                            ? lesson?.pdf.title
                                            : 'Lesson' + ' ' + (i + 1)}
                                        </Typography>
                                      </Button>
                                    </Box>
                                  ))}
                              {!item.isCreate && (
                                <Box>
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
                            </Box>
                          </Card>
                        ))}
                      </Box>

                      <Box
                        display={'flex'}
                        justifyContent={'center'}
                        p={'18px 0'}
                        borderTop={'1px solid #E0E0E0'}
                      >
                        <Button
                          sx={{ width: '313px', margin: '0 auto' }}
                          variant={'contained'}
                          onClick={() =>
                            arrayHelpers.push({
                              id: 'course' + uniqueId(),
                              lessons: [],
                              title: `Untitled Chapter ${
                                values.chapters.length + 1
                              }`,
                              orderNo: values.chapters.length + 1,
                              isCreate: true,
                              courseId: courseId
                            })
                          }
                        >
                          ADD CHAPTER
                        </Button>
                      </Box>
                    </Box>
                    {activeChapter !== null ? (
                      <Box flex={0.6} p={'20px 36px'}>
                        <Wrapper
                          submitForm={submitForm}
                          values={values}
                          handleClose={handleDelete}
                        >
                          <Field
                            component={TextField}
                            name={`chapters.${activeChapter}.title`}
                            fullWidth
                            placeholder="Select a video file "
                          />
                        </Wrapper>
                      </Box>
                    ) : values.lessons &&
                      activeLesson !== null &&
                      values.lessons[activeLesson] &&
                      values.lessons[activeLesson]['type'] ? (
                      <CardContent
                        selected={values.lessons[activeLesson]}
                        values={values}
                        chapters={values.chapters}
                        activeChapter={activeChapter}
                        activeLesson={activeLesson}
                        handleDelete={handleDelete}
                        submitForm={submitForm}
                      />
                    ) : activeLesson !== null && !isEmpty(values.lessons) ? (
                      <Box flex={0.6} p={'20px 36px'}>
                        <Box
                          display={'flex'}
                          justifyContent={'space-between'}
                          alignItems={'center'}
                          mb={'45px'}
                        >
                          <StyledTypo1>Lessons</StyledTypo1>
                          <Button sx={{ background: '#fff' }}>
                            <StyledTypo1>Lessons</StyledTypo1>
                          </Button>
                        </Box>
                        <Box mb={'45px'}>
                          <StyledTypo1>Deliver learning content</StyledTypo1>
                        </Box>
                        <Grid container spacing={1}>
                          <Grid
                            item
                            xs={6}
                            onClick={() => {
                              if (activeLesson !== null) {
                                let oldLessons: any = values.lessons;
                                oldLessons[activeLesson].type = 'video';
                                oldLessons[activeLesson].video = {
                                  title: 'Lessons ' + values.lessons.length,
                                  videoUrl: ''
                                };

                                setFieldValue('lessons', oldLessons);
                              }
                            }}
                          >
                            <ActionCard
                              title={'Video'}
                              info={
                                'Easily upload and display your video content in Glider'
                              }
                              Img={
                                <Image
                                  src={'/images/video.svg'}
                                  width={'35px'}
                                  height={'20px'}
                                  alt={'video'}
                                />
                              }
                            />
                          </Grid>
                          <Grid
                            item
                            xs={6}
                            onClick={() => {
                              if (activeLesson !== null) {
                                let oldLessons: any = values.lessons;
                                oldLessons[activeLesson].type = 'pdf';
                                oldLessons[activeLesson].pdf = {
                                  title: 'Lessons ' + values.lessons.length,

                                  pdfUrl: ''
                                };

                                setFieldValue('lessons', oldLessons);
                              }
                            }}
                          >
                            <ActionCard
                              title={'Pdf'}
                              info={
                                'Easily upload and display your video content in Glider'
                              }
                              Img={
                                <Image
                                  src={'/images/pdf.svg'}
                                  width={'30px'}
                                  height={'35px'}
                                  alt={'video'}
                                />
                              }
                            />
                          </Grid>
                          <Grid item xs={6}>
                            <ActionCard
                              title={'Quiz'}
                              info={
                                'Easily upload and display your video content in Glider'
                              }
                              Img={
                                <Image
                                  src={'/images/quiz.svg'}
                                  width={'32px'}
                                  height={'32px'}
                                  alt={'video'}
                                />
                              }
                            />
                          </Grid>
                        </Grid>
                      </Box>
                    ) : (
                      <EmptyCard />
                    )}
                  </Box>
                </div>
              )}
            />
          </Form>
        );
      }}
    </Formik>
  );
}
export const CardContent = ({
  activeChapter,
  chapters,
  selected,
  handleDelete,
  values,
  submitForm,
  activeLesson
}: {
  selected: any;
  activeChapter: number | null;
  chapters: any;
  handleDelete: any;
  values: any;
  submitForm: any;
  activeLesson: any;
}) => {
  return (
    <Box flex={0.6} p={'20px 36px'}>
      {selected.type && selected.type === 'video' ? (
        <Video
          chapters={chapters}
          activeChapterIndex={activeChapter}
          activeLesson={activeLesson}
          handleDelete={handleDelete}
          values={values}
          submitForm={submitForm}
        />
      ) : (
        <Pdf
          chapters={chapters}
          activeChapterIndex={activeChapter}
          handleDelete={handleDelete}
          values={values}
          submitForm={submitForm}
          activeLesson={activeLesson}
        />
      )}
    </Box>
  );
};
export const ActionCard = ({ title, info, Img }: any) => {
  return (
    <Box
      display={'flex'}
      alignItems={'center'}
      gap={'18px'}
      sx={{ cursor: 'pointer' }}
    >
      <Box
        sx={{
          background: '#fff',
          borderRadius: '10px',
          padding: '20px'
        }}
      >
        {Img}
      </Box>
      <Box display={'flex'} gap={'4px'} flexDirection={'column'}>
        <StyledTypo color={'primary'}>{title}</StyledTypo>
        <StyledTypo1>{info}</StyledTypo1>
      </Box>
    </Box>
  );
};
export const EmptyCard = () => {
  return (
    <Box margin={'0 auto'} textAlign={'center'}>
      <Image width={'84px'} height={'68px'} src={'/images/create.svg'} />
      <Box p={'15px 0'}>
        <StyledTypo>Let&apos;s build your course</StyledTypo>
      </Box>
      <StyledTypo1>
        The ‘Curriculum’ tab is where you&apos;ll determine the layout of your
        course, add your content, and include quizzes, surveys, discussions, and
        more! Click the &apos;Add Chapter&apos; button on the left to get
        started.
      </StyledTypo1>
    </Box>
  );
};
export default Curriculum;
