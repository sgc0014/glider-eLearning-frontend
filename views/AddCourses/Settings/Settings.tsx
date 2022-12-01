import {
  BoxProps,
  Button,
  Card,
  FormLabel,
  Grid,
  IconButton,
  styled,
  TypographyProps,
  Typography,
  TextField as MuiTextField
} from '@mui/material';
import { Box } from '@mui/system';
import { useMutation } from '@tanstack/react-query';
import { deleteCourse, updateCourse } from 'api/api';
import { useStoreActions, useStoreState } from 'easy-peasy';
import { Field, Form, Formik, FormikProps } from 'formik';
import { TextField } from 'formik-mui';
import useFetchCourse from 'hooks/useFetchCourse';
import useFetchCourseDetails from 'hooks/useFetchCourseDetails';
import Image from 'next/image';
import { useRouter } from 'next/router';
import React from 'react';

const StyledTypo = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '20px',
  lineHeight: '24.2px',
  fontWeight: '400',
  fontFamily: 'Inter',
  color: theme.palette.common.black
}));
const StyledTypo1 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '17px',
  fontWeight: '400',
  fontFamily: 'Inter',
  color: theme.palette.common.black
}));
const StyledTypo2 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '16.94px',
  fontWeight: '300',
  fontFamily: 'Inter',
  color: theme.palette.common.black,
  textTransform: 'capitalize'
}));
const StyledTypo3 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '16.94px',
  fontWeight: '500',
  fontFamily: 'Inter',
  color: theme.palette.common.white,
  textTransform: 'capitalize'
}));
const StyledTypo4 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '16.94px',
  fontWeight: '600',
  fontFamily: 'Inter',
  textTransform: 'capitalize'
}));
const StyledTypo5 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '12px',
  lineHeight: '14.52px',
  fontWeight: '300',
  fontFamily: 'Inter',
  color: theme.palette.common.black,
  textTransform: 'capitalize',
  marginTop: '10px'
}));
const StyledBox = styled(Box)<BoxProps>(({ theme }) => ({
  background: theme.palette.primary.main
}));
function Settings() {
  const router = useRouter();
  const courseId = router.query.slug;

  const { course } = useStoreState((state: any) => state.adminCourses);
  const { courseCreateSuccess, courseDeleteSuccess } = useStoreActions(
    (actions: any) => actions.adminCourses
  );

  const mutation: any = useMutation({
    mutationFn: (params) => {
      return updateCourse(params);
    }
  });
  const deleteMutation: any = useMutation({
    mutationFn: (params) => {
      return deleteCourse(params);
    }
  });

  return (
    <Box
      maxWidth={'817px'}
      padding={'20px 0'}
      borderRadius={'10px'}
      pt={'60px'}
      margin={'0 auto'}
    >
      <Formik
        enableReinitialize
        initialValues={{
          id: course?.id ?? '',
          title: course?.title ?? '',
          // url: '',
          instructors: course?.instructors ?? '',
          imageUrl: course?.imageUrl ?? '',
          description: course?.description ?? ''
        }}
        onSubmit={async (values, { resetForm }) => {
          try {
            mutation.mutate(values, {
              onSuccess: (data: any) => {
                courseCreateSuccess(data);
              }
            });
          } catch (error) {}
        }}
      >
        {({ values }: FormikProps<any>) => {
          console.log('values', values);
          return (
            <Card>
              <Form>
                <Grid container spacing={4}>
                  <Grid container item xs={6}>
                    <Box p={'20px 0'}>
                      <StyledTypo>Basic settings</StyledTypo>
                    </Box>
                    <Grid container xs={12} spacing={2}>
                      <Grid item xs={12}>
                        <Box pb={'10px'}>
                          <FormLabel>
                            <StyledTypo1>Course Name</StyledTypo1>
                          </FormLabel>
                        </Box>
                        <Field
                          component={TextField}
                          name="title"
                          placeholder="Your First Course"
                          sx={{ height: '41px' }}
                          fullWidth
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <Box pb={'10px'}>
                          <FormLabel>
                            <StyledTypo1>Course Url</StyledTypo1>
                          </FormLabel>
                        </Box>
                        <MuiTextField
                          fullWidth
                          sx={{ height: '41px' }}
                          placeholder="Your First Course"
                        />
                        <Box pt={'30px'}>
                          <StyledTypo1>
                            {
                              ' https://codemasters.thinkific.com/courses/ your-first-course'
                            }
                          </StyledTypo1>
                        </Box>
                      </Grid>
                    </Grid>
                    <Grid item xs={12}>
                      <Box>
                        <FormLabel>
                          <StyledTypo1>Choose your instructor</StyledTypo1>
                        </FormLabel>
                      </Box>
                      <Field
                        component={TextField}
                        name="instructors"
                        placeholder="John Doe"
                        sx={{ height: '41px' }}
                        fullWidth
                      />
                    </Grid>
                  </Grid>
                  <Grid container item xs={6} spacing={4}>
                    <Grid item xs={12}>
                      <Box
                        margin={' 0 0 0 auto'}
                        display={'flex'}
                        justifyContent={'flex-end'}
                        p={'20px 0'}
                        width={'100%'}
                      >
                        <Button
                          variant={'contained'}
                          type={'submit'}
                          color={'primary'}
                        >
                          Save
                        </Button>
                      </Box>
                    </Grid>

                    <Grid item xs={12}>
                      <StyledTypo1>Course Image</StyledTypo1>
                    </Grid>
                    <Grid item xs={12}>
                      <StyledTypo2>Suggested Dimensions: 760x420px</StyledTypo2>
                    </Grid>
                    <Grid item xs={12}>
                      <Box
                        width={'100%'}
                        height={'109px'}
                        borderRadius={'5px'}
                        sx={{ background: '#00645366' }}
                        display={'flex'}
                        justifyContent={'center'}
                        alignItems={'center'}
                        position={'relative'}
                      >
                        <Image
                          src={'/images/img.svg'}
                          width={'71px'}
                          height={'60px'}
                          alt={'logo'}
                        />
                        <StyledBox
                          display={'flex'}
                          alignItems={'center'}
                          justifyContent={'space-between'}
                          height={'28px'}
                          position={'absolute'}
                          bottom={'0'}
                          left={0}
                          right={0}
                        >
                          <Button>
                            <StyledTypo3>UPLOAD</StyledTypo3>
                          </Button>
                          <IconButton>
                            <Image
                              src={'/images/del.svg'}
                              width={'12.67px'}
                              height={'13.3px'}
                              alt={'del'}
                            />
                          </IconButton>
                        </StyledBox>
                      </Box>
                    </Grid>
                    <Grid item xs={12}>
                      <Box pb={'10px'}>
                        <FormLabel>
                          <StyledTypo1>Course description</StyledTypo1>
                        </FormLabel>
                      </Box>
                      <Box pb={'10px'}>
                        <StyledTypo2>
                          {'Include a brief description of your course.'}
                        </StyledTypo2>
                        <StyledTypo2>Max 250 characters.</StyledTypo2>
                      </Box>

                      <Field
                        component={TextField}
                        fullWidth
                        placeholder="Course description"
                        multiline
                        minRows={4}
                        name="description"
                        
                      />
                    </Grid>
                  </Grid>
                </Grid>
                <Box>
                  <StyledTypo4 color={'white'}>Delete this course</StyledTypo4>
                  <StyledTypo1>
                    Delete this course Make sure this breakup is for real,
                    because once you delete a course, it cannot be <br />{' '}
                    recovered.
                  </StyledTypo1>
                  <StyledTypo5>
                    Note: A course can only be deleted if it has zero
                    enrollments.
                  </StyledTypo5>
                </Box>
                <Box mt={'36px'}>
                  <Button
                    onClick={() => {
                      deleteMutation.mutate(course?.id, {
                        onSuccess: (data: any) => {
                          courseDeleteSuccess(data);
                          router.push('/dashboard');
                        }
                      });
                    }}
                  >
                    <Image
                      src={'/images/delete.svg'}
                      width={'27px'}
                      height={'28p.3x'}
                      alt={'logo'}
                    />
                    <StyledTypo4 sx={{ marginLeft: '16px' }} color={'error'}>
                      DELETE THIS COURSE
                    </StyledTypo4>
                  </Button>
                </Box>
              </Form>
            </Card>
          );
        }}
      </Formik>
    </Box>
  );
}

export default Settings;
