import {
  Box,
  Button,
  Card,
  Grid,
  styled,
  Typography,
  TypographyProps
} from '@mui/material';
import React from 'react';
import AddIcon from '@mui/icons-material/Add';
import Image from 'next/image';
import { Formik, Form, Field, FieldArray } from 'formik';
import Video from './components/Video';
import Pdf from './components/Pdf';
import { isEmpty, uniqueId } from 'lodash';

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
  const [activeChapter, setActiveChapter] = React.useState<number>(0);
  const [activeLesson, setActiveLesson] = React.useState<number>(0);

  const handleClose = () => {};

  return (
    <Formik
      initialValues={{
        chapters: [
          {
            id: uniqueId()
          }
        ],
        lessons: [],
        activeIndex: null
      }}
      onSubmit={(values, { setSubmitting }) => {}}
    >
      {({ values, setFieldValue }) => {
        return (
          <Form>
            <FieldArray
              name="chapters"
              render={(arrayHelpers) => (
                <div>
                  <Box display={'flex'}>
                    <Box
                      minHeight={'487px'}
                      borderRight={'1px solid #E0E0E0'}
                      flex={0.4}
                      display={'flex'}
                      flexDirection={'column'}
                      justifyContent={'space-between'}
                    >
                      <Box
                        p={'25px 50px 20px 20px'}
                        display={'flex'}
                        flexDirection={'column'}
                        gap={'10px'}
                      >
                        {values.chapters.map((item, index) => (
                          <Card
                            key={item?.id}
                            elevation={0}
                            sx={{
                              borderRadius: '10px',
                              minHeight: '132px',
                              padding: '23px'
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
                              >
                                <Typography>Draft</Typography>
                                <Typography>Chapter {index + 1}</Typography>
                              </Box>
                              {values?.lessons &&
                                values?.lessons
                                  .filter(
                                    (elem: any) => elem.parentId === item.id
                                  )
                                  .map((lesson: any, i) => (
                                    <Box
                                      mt={'10px'}
                                      mb={'10px'}
                                      key={lesson?.id}
                                    >
                                      <Button
                                        onClick={() => {
                                          setFieldValue('activeIndex', i);
                                        }}
                                      >
                                        <Typography
                                          textTransform={'capitalize'}
                                        >
                                          {lesson?.title
                                            ? lesson?.title
                                            : lesson?.name}
                                        </Typography>
                                      </Button>
                                    </Box>
                                  ))}
                              <Box>
                                <Button
                                  startIcon={<AddIcon />}
                                  sx={{ borderRadius: '0', width: '166px' }}
                                  variant={'contained'}
                                  onClick={() => {
                                    setFieldValue('lessons', [
                                      ...values.lessons,
                                      {
                                        id: uniqueId(),
                                        type: null,
                                        name: `Lesson `,
                                        title: '',
                                        order: values.lessons.length + 1,
                                        videoUrl: '',
                                        parentId: item?.id
                                      }
                                    ]);
                                  }}
                                >
                                  ADD LESSON
                                </Button>
                              </Box>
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
                              id: uniqueId(),
                              lessons: [
                                {
                                  id: uniqueId(),
                                  type: null,
                                  name: 'Lesson '
                                }
                              ]
                            })
                          }
                        >
                          ADD CHAPTER
                        </Button>
                      </Box>
                    </Box>
                    {values.lessons &&
                    values.activeIndex !== null &&
                    values.lessons[values.activeIndex]['type'] ? (
                      <CardContent
                        selected={values.lessons[values.activeIndex]}
                        values={values}
                        chapters={values.chapters}
                        activeChapter={activeChapter}
                        handleClose={handleClose}
                      />
                    ) : values.activeIndex !== null &&
                      !isEmpty(values.lessons) ? (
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
                              if (values.activeIndex !== null) {
                                let oldLessons: any = values.lessons;
                                oldLessons[values.activeIndex].type = 'video';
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
                              if (values.activeIndex !== null) {
                                let oldLessons: any = values.lessons;
                                oldLessons[values.activeIndex].type = 'pdf';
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
  handleClose,
  values
}: {
  selected: any;
  activeChapter: number | null;
  chapters: any;
  handleClose: any;
  values: any;
}) => {
  return (
    <Box flex={0.6} p={'20px 36px'}>
      {selected.type && selected.type === 'video' ? (
        <Video
          chapters={chapters}
          activeChapterIndex={activeChapter}
          handleClose={handleClose}
          values={values}
        />
      ) : (
        <Pdf
          chapters={chapters}
          activeChapterIndex={activeChapter}
          handleClose={handleClose}
        />
      )}
    </Box>
  );
};
export const ActionCard = ({ title, info, Img }: any) => {
  return (
    <Box display={'flex'} alignItems={'center'} gap={'18px'}>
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
