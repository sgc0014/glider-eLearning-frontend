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
import {
  difference,
  isArray,
  isEmpty,
  orderBy,
  random,
  uniqueId
} from 'lodash';
import { useRouter } from 'next/router';
import { useStoreActions, useStoreState } from 'easy-peasy';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  createChapter,
  createLesson,
  deleteChapter,
  deleteLesson,
  updateChapter,
  updateLesson
} from 'api/api';
import useFetchChapter from 'hooks/useFetchChapter';
import useFetchCourseDetails from 'hooks/useFetchCourseDetails';
import * as Yup from 'yup';
import Chapters from './components/Chapters';
import Quiz from './components/Quiz';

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
  const { openAlert } = useStoreActions((actions: any) => actions.alert);

  const {
    lessonDeleteSuccess,
    lessonsCreateSuccess,
    chapterCreateSuccess,
    chapterDeleteSuccess
  } = useStoreActions((actions: any) => actions.adminCourses);

  const chapterMutation: any = useMutation({
    mutationFn: (params: any) => {
      if (params?.isCreate) {
        return createChapter(params);
      }
      return updateChapter(params);
    }
  });
  const chapterDeleteMutation: any = useMutation({
    mutationFn: (params: any) => {
      return deleteChapter(params);
    }
  });
  const lessonMutation: any = useMutation({
    mutationFn: (params: any) => {
      if (params?.isCreate) {
        return createLesson(params);
      }
      return updateLesson(params);
    }
  });
  const queryClient = useQueryClient();
  const deleteLessonMutation: any = useMutation({
    mutationFn: (params: any) => {
      console.log(params);
      return deleteLesson(params);
    },
    onSuccess: (data: any) => {
      lessonDeleteSuccess(data);
      openAlert({
        severity: 'success',
        message: 'Lesson deleted.'
      });
      queryClient.invalidateQueries({ queryKey: ['fetchCourseDetails'] });
    },
    onError: () => {
      openAlert({
        severity: 'error',
        message: 'Lesson action failed'
      });
    }
  });

  const [activeChapter, setActiveChapter] = React.useState<number | null>(0);
  const [activeLesson, setActiveLesson] = React.useState<number | null>(0);
  const [activeLessonType, setActiveLessonType] = React.useState<any>(null);

  //add validation only for type quiz
  const validation =
    activeLessonType && activeLessonType === 'quiz'
      ? Yup.object()
          .shape({
            questions: Yup.array().of(
              Yup.object().shape({
                question: Yup.string()
                  .required('Question is required')
                  .max(260, 'Maximum 160 characters allowed'),
                answers: Yup.array().of(
                  Yup.object().shape({
                    text: Yup.string().required('Answer is required')
                  })
                ),
                explanation: Yup.string()
              })
            )
          })
          .nullable()
      : Yup.object().shape({}).nullable();
  console.log(
    'activeLesson',
    activeLesson,
    activeLessonType,
    activeLessonType && activeLessonType === 'quiz'
  );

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
        ),
        lessons: Yup.array().of(
          Yup.object().shape({
            quiz: validation
          })
        )
      })}
      onSubmit={(values, { setSubmitting, setFieldValue }) => {
        if (activeChapter !== null) {
          let oldChapters = values.chapters;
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
                if (oldChapters[activeChapter].isCreate) {
                  openAlert({
                    severity: 'success',
                    message: 'Chapter created.'
                  });
                } else {
                  openAlert({
                    severity: 'success',
                    message: 'Chapter updated.'
                  });
                }
                oldChapters[activeChapter].isCreate = false;
                oldChapters[activeChapter].id = data.id;
                data['isCreate'] = false;
                data['lessons'] = [];
                chapterCreateSuccess(data);
                setFieldValue('chapters', oldChapters);
                setSubmitting(false);
              },
              onError: () => {
                openAlert({
                  severity: 'error',
                  message: 'Chapter action failed'
                });
                setSubmitting(false);
              }
            }
          );

          // setActiveChapter(null);
        } else {
          if (activeLesson !== null) {
            const oldLessons: any = values.lessons;
            let oldQuiz: any = oldLessons[activeLesson]?.quiz;
            let removedQuestions = [];
            if (!oldLessons[activeLesson].isCreate) {
              let allLessons: any = [];

              course?.chapters.map((chapter: any) => {
                allLessons = [...allLessons, ...chapter.lessons];
                return chapter;
              });
              let lesson = allLessons?.find(
                (el: any) => el?.id === oldLessons[activeLesson]?.id
              );

              if (lesson && lesson.quiz) {
                console.log('lesson', lesson);
                removedQuestions = difference(
                  lesson?.quiz?.questions?.map((el: any) => el?.id),
                  oldQuiz?.questions?.map((el: any) => el?.id)
                );
                let error = false;
                const newQuestions = oldQuiz?.questions?.map(
                  (question: any) => {
                    //validate answer length
                    let removedAnswers: any = [];
                    let selectedQuestion = lesson?.quiz?.questions?.find(
                      (el: any) => el?.id === question?.id
                    );

                    if (selectedQuestion) {
                      console.log(
                        'selectedQuestion',
                        selectedQuestion,
                        selectedQuestion?.answers?.map((el: any) => el?.id),
                        question.answers?.map((el: any) => el?.id)
                      );
                      removedAnswers = difference(
                        selectedQuestion?.answers?.map((el: any) => el?.id),
                        question?.answers?.map((el: any) => el?.id)
                      );
                    }
                    question['removedAnswers'] = removedAnswers;
                   
                    if (question?.answers.length < 2) {
                      error = true;
                    }
                    return question;
                  }
                );
                console.log(error);
                if (error) {
                  openAlert({
                    severity: 'error',
                    message: 'Atleast 2 answers required for all questions.'
                  });
                  setSubmitting(false);
                  return;
                }

                oldQuiz['questions'] = newQuestions;
                oldQuiz['removedQuestions'] = removedQuestions;
              }
              console.log('oldQuiz', oldQuiz);
            }
            lessonMutation.mutate(
              {
                chapterId: oldLessons[activeLesson].chapterId,
                orderNo: oldLessons[activeLesson].orderNo,
                title: oldLessons[activeLesson].title,
                isCreate: oldLessons[activeLesson].isCreate,
                id: oldLessons[activeLesson].isCreate
                  ? null
                  : oldLessons[activeLesson].id,
                video: oldLessons[activeLesson].video ?? null,
                pdf: oldLessons[activeLesson].pdf ?? null,
                type: oldLessons[activeLesson].type ?? null,
                quiz: oldQuiz ?? null
              },
              {
                onSuccess: (data: any) => {
                  data['isCreate'] = false;
                  lessonsCreateSuccess(data);
                  if (oldLessons[activeLesson].isCreate) {
                    openAlert({
                      severity: 'success',
                      message: 'Lesson created.'
                    });
                  } else {
                    openAlert({
                      severity: 'success',
                      message: 'Lesson updated.'
                    });
                  }
                  setSubmitting(false);

                  queryClient.invalidateQueries({
                    queryKey: ['fetchCourseDetails']
                  });
                },
                onError: () => {
                  openAlert({
                    severity: 'error',
                    message: 'Lesson action failed'
                  });
                  setSubmitting(false);
                }
              }
            );
          }
        }
      }}
    >
      {({ values, setFieldValue, submitForm, errors, isSubmitting }) => {
        console.log('test ===>', values, errors, isSubmitting);

        // eslint-disable-next-line react-hooks/rules-of-hooks
        React.useEffect(() => {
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
              let oldVideo = item?.type === 'video' ? item?.video : null;
              if (
                oldVideo &&
                oldVideo.attachment &&
                isArray(oldVideo.attachment)
              ) {
                oldVideo.attachment = JSON.stringify(oldVideo?.attachment);
              }
              let oldPdf = item?.type === 'pdf' ? item?.pdf : null;
              if (oldPdf && oldPdf.attachment && isArray(oldPdf.attachment)) {
                oldPdf.attachment = JSON.stringify(oldPdf?.attachment);
              }

              return {
                ...item,
                video: oldVideo,
                // quiz: item?.type === 'quiz' ? item?.quiz[0] : null

                pdf: oldPdf
              };
            });
            console.log('newLesson', newLessons);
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
          setActiveLesson(null);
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
                        height={'60vh'}
                        overflow={'auto'}
                      >
                        {values.chapters.map((item: any, index: any) => (
                          <Chapters
                            key={item?.id}
                            values={values}
                            item={item}
                            setActiveChapter={setActiveChapter}
                            index={index}
                            setActiveLesson={setActiveLesson}
                            setFieldValue={setFieldValue}
                            setActiveLessonType={setActiveLessonType}
                          />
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
                          handleDelete={() => {
                            if (values.chapters[activeChapter].isCreate) {
                              chapterDeleteSuccess(
                                values.chapters[activeChapter]
                              );
                              setActiveChapter(null);
                              setActiveLesson(null);
                            } else {
                              chapterDeleteMutation.mutate(
                                values.chapters[activeChapter],
                                {
                                  onSuccess: (data: any) => {
                                    console.log('data', data);
                                    openAlert({
                                      severity: 'success',
                                      message: 'Chapter deleted.'
                                    });
                                    chapterDeleteSuccess(
                                      values.chapters[activeChapter]
                                    );
                                    setActiveChapter(null);
                                    setActiveLesson(null);
                                    // queryClient.invalidateQueries({ queryKey: ['fetchCourseDetails'] });
                                  }
                                }
                              );
                            }
                          }}
                          title={
                            values.chapters[activeChapter]?.title ?? 'Chapter'
                          }
                        >
                          <Field
                            component={TextField}
                            name={`chapters.${activeChapter}.title`}
                            fullWidth
                            placeholder="Chapter title"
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
                        setFieldValue={setFieldValue}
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
                                  title: 'Lessons',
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
                                  title: 'Lessons',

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
                          <Grid
                            item
                            xs={6}
                            onClick={() => {
                              if (activeLesson !== null) {
                                let oldLessons: any = values.lessons;
                                oldLessons[activeLesson].type = 'quiz';
                                oldLessons[activeLesson].quiz = {
                                  title: 'Quiz',
                                  description: '',
                                  questions: []
                                };

                                setFieldValue('lessons', oldLessons);
                              }
                            }}
                          >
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
  activeLesson,
  setFieldValue
}: {
  selected: any;
  activeChapter: number | null;
  chapters: any;
  handleDelete: any;
  values: any;
  submitForm: any;
  activeLesson: any;
  setFieldValue: any;
}) => {
  return (
    <Box
      flex={0.6}
      p={'20px 36px'}
      sx={{ maxHeight: 'calc(100vh - 230px)', overflowX: 'auto' }}
    >
      {selected.type && selected.type === 'video' ? (
        <Video
          chapters={chapters}
          activeChapterIndex={activeChapter}
          activeLesson={activeLesson}
          handleDelete={handleDelete}
          values={values}
          submitForm={submitForm}
          setFieldValue={setFieldValue}
        />
      ) : selected.type && selected.type === 'pdf' ? (
        <Pdf
          chapters={chapters}
          activeChapterIndex={activeChapter}
          handleDelete={handleDelete}
          values={values}
          submitForm={submitForm}
          activeLesson={activeLesson}
          setFieldValue={setFieldValue}
        />
      ) : (
        <Quiz
          chapters={chapters}
          activeChapterIndex={activeChapter}
          handleDelete={handleDelete}
          values={values}
          submitForm={submitForm}
          activeLesson={activeLesson}
          setFieldValue={setFieldValue}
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
    <Box pt={'60px'} ml={'auto'} mr={'auto'} textAlign={'center'}>
      <Image
        width={'84px'}
        alt={'empty'}
        height={'68px'}
        src={'/images/create.svg'}
      />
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
