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
import { useMutation, useQuery } from '@tanstack/react-query';
import { deleteCourse, fetchStudentInCourse, updateCourse } from 'api/api';
import { UserRole } from 'constant';
import { useStoreActions, useStoreState } from 'easy-peasy';
import { Field, Form, Formik, FormikProps } from 'formik';
import { Autocomplete, TextField } from 'formik-mui';
import useFetchCourse from 'hooks/useFetchCourse';
import useFetchCourseDetails from 'hooks/useFetchCourseDetails';
import useFetchUsers from 'hooks/useUsersList';
import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import DeleteConfirmation from './components/DeleteConfirmation';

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
  const { users } = useStoreState((actions: any) => actions.users);

  const { courseCreateSuccess, courseDeleteSuccess } = useStoreActions(
    (actions: any) => actions.adminCourses
  );

  const mutation: any = useMutation({
    mutationFn: (params) => {
      return updateCourse(params);
    }
  });

  const { isLoading, isError, data, error } = useQuery({
    queryFn: () => {
      return fetchStudentInCourse({
        courseId: courseId,
        role: UserRole.INSTRUCTOR
      });
    },
    onSuccess: (data) => {
      console.log('data', data);
      setStudentList(
        data.filter((elem: any) => elem?.role === UserRole.INSTRUCTOR)
      );
    }
  });

  useFetchUsers({ role: UserRole.INSTRUCTOR });

  const [studentList, setStudentList] = useState([]);
  const [activeId, setActiveId] = React.useState(null);
  const [openEditModal, setOpenEditModal] = React.useState(null);
  const [openDeleteModal, setOpenDeleteModal] = React.useState(null);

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
          instructors: studentList ?? [],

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
        {({ values, touched, errors }: FormikProps<any>) => {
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
                          value={course?.slug ?? ''}
                          disabled={true}
                        />
                        <Box pt={'30px'}>
                          <StyledTypo1>
                            {' https://codemasters.thinkific.com/courses/' +
                              course?.slug}
                          </StyledTypo1>
                        </Box>
                      </Grid>
                    </Grid>
                    <Grid item xs={12}>
                      <Field
                        name="instructors"
                        component={Autocomplete}
                        options={users}
                        getOptionLabel={(option: any) => option?.name}
                        style={{ width: 300 }}
                        multiple
                        renderInput={(params: any) => (
                          <MuiTextField
                            {...params}
                            // We have to manually set the corresponding fields on the input component
                            name="instructors"
                            error={
                              touched['instructors'] && !!errors['instructors']
                            }
                            helperText={errors['instructors']}
                            label="Choose your instructor"
                            variant="outlined"
                          />
                        )}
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
                      setActiveId(course?.id);
                      setOpenDeleteModal(course?.id);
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
                <DeleteConfirmation
                  openModal={openDeleteModal}
                  activeId={activeId}
                  setActiveId={setActiveId}
                  setOpenModal={setOpenDeleteModal}
                />
              </Form>
            </Card>
          );
        }}
      </Formik>
    </Box>
  );
}

export default Settings;
