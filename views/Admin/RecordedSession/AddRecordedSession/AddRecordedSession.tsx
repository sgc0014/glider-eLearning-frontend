import CheckBoxIcon from '@mui/icons-material/CheckBox';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  BoxProps,
  Card,
  FormLabel,
  Grid,
  styled,
  Typography,
  TypographyProps
} from '@mui/material';
import { Box } from '@mui/system';
import { useMutation } from '@tanstack/react-query';
import { createCourse } from 'api';
import Upload from 'components/Upload';
import { UserRole } from 'constant';
import { useStoreActions, useStoreState } from 'easy-peasy';
import { Field, Formik, FormikProps } from 'formik';
import { TextField } from 'formik-mui';
import useFetchUsers from 'hooks/useUsersList';
import React, { Fragment } from 'react';
import * as Yup from 'yup';
import Wrapper from './Wrapper';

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
function AddRecordedSession() {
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
  const handleUpload = ({ preview, key }: any) => {};
  return (
    <Fragment>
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
            <Wrapper>
              <Card>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <FormLabel>
                      <StyledTypo1>Title</StyledTypo1>
                    </FormLabel>
                    <Field
                      component={TextField}
                      name={`title`}
                      fullWidth
                      placeholder="Select a video file "
                    />
                  </Grid>
                  
                  <Grid item xs={12}>
                    <FormLabel>
                      <StyledTypo1>Video Url</StyledTypo1>
                    </FormLabel>
                    <Field
                      component={TextField}
                      name={`videoUrl`}
                      fullWidth
                      placeholder="Select a video file "
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Upload type="video" />
                  </Grid>
                  <Grid item xs={12}>
                    <Upload
                      type="pdf"
                      infoText="You can upload files with the extension: pdf"
                      quickInfo=""
                      fileType="application/pdf"
                      onComplete={handleUpload}
                    />
                  </Grid>
                </Grid>
              </Card>
            </Wrapper>
          );
        }}
      </Formik>
    </Fragment>
  );
}

export default AddRecordedSession;
