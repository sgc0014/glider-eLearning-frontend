import {
  AutocompleteRenderInputParams,
  BoxProps,
  Button,
  Card,
  Dialog,
  FormLabel,
  Grid,
  IconButton,
  styled,
  Typography,
  TypographyProps,
  TextField as MuiTextField,
  Checkbox
} from '@mui/material';
import { Box } from '@mui/system';
import { useMutation } from '@tanstack/react-query';
import { createCourse } from 'api';
import Upload from 'components/Upload';
import { UserRole } from 'constant';
import { useStoreActions, useStoreState } from 'easy-peasy';
import { Field, Form, Formik, FormikProps } from 'formik';
import { Autocomplete, TextField } from 'formik-mui';
import useFetchUsers from 'hooks/useUsersList';
import Image from 'next/image';
import React, { Fragment } from 'react';
import * as Yup from 'yup';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';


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

const StyledBox = styled(Box)<BoxProps>(({ theme }) => ({
  background: theme.palette.primary.main
}));
function AddCourseModal() {
  const { courseCreateSuccess } = useStoreActions(
    (actions: any) => actions.adminCourses
  );
  const { instructors } = useStoreState((actions: any) => actions.users);

  useFetchUsers({ role: UserRole.INSTRUCTOR });
  const { openAlert } = useStoreActions((actions: any) => actions.alert);

  const mutation: any = useMutation({
    mutationFn: (params) => {
      return createCourse(params);
    }
  });

  const [modalOpen, setModalOpen] = React.useState(false);
  const handleClose = () => {
    setModalOpen(false);
  };
  const handleOpen = () => {
    setModalOpen(true);
  };

  const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
  const checkedIcon = <CheckBoxIcon fontSize="small" />;

  return (
    <Fragment>
      <Button
        variant="contained"
        color={'primary'}
        sx={{ margin: '0 0 auto auto' }}
        onClick={handleOpen}
      >
        NEW COURSE
      </Button>
      <Dialog
        open={modalOpen}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        PaperProps={{
          style: { maxWidth: '817px' }
        }}
      >
        <Formik
          initialValues={{
            title: '',
            // url: '',
            instructors: [],
            imageUrl: '',
            preview: '',
            description: ''
          }}
          validationSchema={Yup.object({
            title: Yup.string()
              .required('Title is required')
              .max(160, 'Maximum 160 characters allowed'),
            // instructors: Yup.string()
            //   .required('Instructor is required')
            //   .max(160, 'Maximum 160 characters allowed'),
            imageUrl: Yup.string(),
            description: Yup.string()
              .required('Description is required')
              .max(160, 'Maximum 160 characters allowed')
          })}
          onSubmit={async (values, { resetForm }) => {
            try {
              mutation.mutate(
                {
                  ...values,
                  instructors: values.instructors.map((el: any) => el?.id)
                },
                {
                  onSuccess: (data: any) => {
                    resetForm();
                    courseCreateSuccess(data);
                    handleClose();
                    openAlert({
                      severity: 'success',
                      message: 'Course created.'
                    });
                  }
                }
              );
            } catch (error) {}
          }}
        >
          {({
            isSubmitting,
            errors,
            touched,
            values,
            setFieldValue
          }: FormikProps<any>) => {
            return (
              <Box
                maxWidth={'817px'}
                padding={'20px 0'}
                borderRadius={'10px'}
                pt={'60px'}
                margin={'0 auto'}
              >
                <Form>
                  <Card>
                    <Grid container spacing={4}>
                      <Grid container item xs={6}>
                        <Grid container xs={12} spacing={2}>
                          <Grid item xs={12}>
                            <Box pb={'10px'}>
                              <FormLabel>
                                <StyledTypo1>Course Name</StyledTypo1>
                              </FormLabel>
                            </Box>
                            <Field
                              component={TextField}
                              fullWidth
                              name="title"
                              placeholder="Your First Course"
                            />
                          </Grid>
                          {/* <Grid item xs={12}>
                            <Box pb={'10px'}>
                              <FormLabel>
                                <StyledTypo1>Course Url</StyledTypo1>
                              </FormLabel>
                            </Box>
                            <Field
                              component={TextField}
                              fullWidth
                              name="url"
                              placeholder="Course url"
                            />

                            <Box pt={'30px'}>
                              <StyledTypo1>
                                {
                                  ' https://codemasters.thinkific.com/courses/ your-first-course'
                                }
                              </StyledTypo1>
                            </Box>
                          </Grid> */}
                        </Grid>
                        <Grid item xs={12}>
                          <Box>
                            <FormLabel>
                              {/* <StyledTypo1>Choose your instructor</StyledTypo1> */}
                            </FormLabel>
                          </Box>
                          <Field
                            name="instructors"
                            component={Autocomplete}
                            options={instructors}
                            getOptionLabel={(option: any) => option?.name}
                            style={{ width: 300 }}
                            multiple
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

                          {/* <Field
                            component={TextField}
                            fullWidth
                            name="instructors"
                            placeholder="John Doe"
                            sx={{ height: '41px' }}
                          /> */}
                        </Grid>
                      </Grid>
                      <Grid container item xs={6} spacing={4}>
                        <Grid item xs={12}>
                          <StyledTypo1>Course Image</StyledTypo1>
                        </Grid>
                        <Grid item xs={12}>
                          <StyledTypo2>
                            Suggested Dimensions: 760x420px
                          </StyledTypo2>
                        </Grid>
                        <Grid item xs={12}>
                          <Upload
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
                        <Grid item xs={12}>
                          <Box textAlign={'right'}>
                            <Button
                              variant="contained"
                              color={'primary'}
                              sx={{ margin: '0 0 auto auto' }}
                              type="submit"
                            >
                              {isSubmitting ? 'Loading' : 'Save'}
                            </Button>
                          </Box>
                        </Grid>
                      </Grid>
                    </Grid>
                  </Card>
                </Form>
              </Box>
            );
          }}
        </Formik>
      </Dialog>
    </Fragment>
  );
}

export default AddCourseModal;
