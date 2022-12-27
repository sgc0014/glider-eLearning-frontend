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
  TextField as MuiTextField,
  Checkbox
} from '@mui/material';
import InputAdornment from '@mui/material/InputAdornment';
import { Box } from '@mui/system';
import { useMutation, useQuery } from '@tanstack/react-query';
import { deleteCourse, fetchStudentInCourse, updateCourse } from 'api/api';
import Upload from 'components/Upload';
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
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import _ from 'lodash';
import copy from 'clipboard-copy';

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
  const { instructors } = useStoreState((actions: any) => actions.users);

  const { openAlert } = useStoreActions((actions: any) => actions.alert);

  const [instructorChange, setInstructorChange] = useState<any>([
    {
      added: [],
      removed: []
    }
  ]);

  useFetchCourseDetails({ courseId });

  const { courseCreateSuccess, courseDeleteSuccess } = useStoreActions(
    (actions: any) => actions.adminCourses
  );

  const mutation: any = useMutation({
    mutationFn: (params) => {
      return updateCourse(params);
    }
  });

  const handleCopy = (content: any) => {
    const url = window.origin + '/courses/' + content;
    copy(url);
  };

  const handleChangeInstructors = (values: any) => {
    console.log(values);

    const A =
      course?.instructors && course?.instructors.length > 0
        ? course?.instructors.map((el: any) => el?.id)
        : [];

    const B = values.length > 0 ? values.map((el: any) => el?.id) : [];

    const added = _.chain(B)
      .filter((item: any) => !A.includes(item))
      .uniq()
      .value();
    const removed = _.chain(A)
      .filter((item: any) => !B.includes(item))
      .uniq()
      .value();

    console.log({ added });
    console.log({ removed });

    setInstructorChange({
      added,
      removed
    });
  };

  useFetchUsers({ role: UserRole.INSTRUCTOR });

  const [activeId, setActiveId] = React.useState(null);
  const [openEditModal, setOpenEditModal] = React.useState(null);
  const [openDeleteModal, setOpenDeleteModal] = React.useState(null);
  const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
  const checkedIcon = <CheckBoxIcon fontSize="small" />;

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
          instructors:
            course?.instructors && course?.instructors.length > 0
              ? instructors?.filter((elem: any) =>
                  course?.instructors
                    .map((el: any) => el?.id)
                    .includes(elem?.id)
                )
              : [],
          preview: course?.image?.url ?? '',
          imageUrl: course?.imageUrl ?? '',
          description: course?.description ?? ''
        }}
        onSubmit={async (values, { resetForm }) => {
          try {
            mutation.mutate(
              {
                ...values,
                instructors: instructorChange.added,
                removedInstructors: instructorChange.removed
              },
              {
                onSuccess: (data: any) => {
                  courseCreateSuccess(data);
                  openAlert({
                    severity: 'success',
                    message: 'Chapter updated.'
                  });
                }
              }
            );
          } catch (error) {}
        }}
      >
        {({ values, touched, errors, setFieldValue }: FormikProps<any>) => {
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
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">
                                <IconButton
                                  aria-label="toggle password visibility"
                                  onClick={handleCopy}
                                  edge="end"
                                >
                                  <ContentCopyIcon />
                                </IconButton>
                              </InputAdornment>
                            )
                          }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <Field
                          name="instructors"
                          fullWidth
                          component={Autocomplete}
                          options={instructors}
                          getOptionLabel={(option: any) => option?.name}
                          multiple
                          onChange={(event: any, values: any) => {
                            handleChangeInstructors(values);
                            setFieldValue('instructors', values);
                          }}
                          renderOption={(
                            props: any,
                            option: any,
                            { selected }: any
                          ) => (
                            <li {...props}>
                              <Checkbox
                                icon={icon}
                                checkedIcon={checkedIcon}
                                style={{ marginRight: 8 }}
                                checked={selected}
                              />
                              <Box display={'flex'} flexDirection="column">
                                <span style={{ fontWeight: 500 }}>
                                  {option.name}
                                </span>
                                <Typography
                                  variant="body2"
                                  color="textSecondary"
                                >
                                  {option?.email}
                                </Typography>
                              </Box>
                            </li>
                          )}
                          renderInput={(params: any) => (
                            <MuiTextField
                              {...params}
                              // We have to manually set the corresponding fields on the input component
                              name="instructors"
                              error={
                                touched['instructors'] &&
                                !!errors['instructors']
                              }
                              helperText={errors['instructors']}
                              label="Choose your instructor"
                              variant="outlined"
                            />
                          )}
                        />
                      </Grid>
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
                      <Upload
                        url={course?.image?.url}
                        imageView={true}
                        onComplete={({ preview, key }: any) => {
                          setFieldValue('imageUrl', key);
                          setFieldValue('preview', key);
                        }}
                      />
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
