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
  TypographyProps,
  TextField as MuiTextField,
  AutocompleteRenderInputParams
} from '@mui/material';
import { Box } from '@mui/system';
import { useMutation } from '@tanstack/react-query';
import { createCourse } from 'api';
import { createRecordedSession, updateRecordedSession } from 'api/api';
import Upload from 'components/Upload';
import { SessionTime, UserRole } from 'constant';
import { useStoreActions, useStoreState } from 'easy-peasy';
import { Field, Formik, FormikProps } from 'formik';
import { Autocomplete, TextField } from 'formik-mui';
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
  
  const { recordedSession } = useStoreState(
    (state: any) => state.adminRecordedSession
  );
  const { recordedSessionCreateSuccess } = useStoreActions(
    (actions: any) => actions.adminRecordedSession
  );
  const { instructors } = useStoreState((actions: any) => actions.users);

  useFetchUsers({ role: UserRole.INSTRUCTOR });
  const { openAlert } = useStoreActions((actions: any) => actions.alert);

  const mutation: any = useMutation({
    mutationFn: (params) => {
      if (recordedSession) {
        return updateRecordedSession(params);
      }
      return createRecordedSession(params);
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

  const allSession = [
    {
      name: SessionTime.MORNING,
      title: '5 - 12 AM',
      value: 'Morning'
    },
    {
      name: SessionTime.EARLY_MORNING,
      title: '5 - 8 AM',
      value: 'Early Morning'
    },
    {
      name: SessionTime.LATE_MORNING,
      title: ' 5 - 12 AM',
      value: 'Late Morning'
    },
    {
      name: SessionTime.EARLY_AFTERNOON,
      title: '11 - 12 AM',
      value: 'Early Afternoon'
    },
    {
      name: SessionTime.AFTERNOON,
      title: ' 5 - 12 AM',
      value: 'Afternoon'
    },
    {
      name: SessionTime.LATE_AFTERNOON,
      title: ' 5 - 12 AM',
      value: 'Late Afternoon'
    },
    {
      name: SessionTime.NIGHT,
      title: ' 5 - 12 AM',
      value: 'Night'
    }
  ];
  return (
    <Fragment>
      <Formik
        enableReinitialize
        initialValues={{
          title: recordedSession?.title ?? '',
          // url: '',
          instructors:
            recordedSession?.instructors &&
            recordedSession?.instructors.length > 0
              ? instructors?.filter((elem: any) =>
                  recordedSession?.instructors
                    .map((el: any) => el?.id)
                    .includes(elem?.id)
                )
              : [],
          imageUrl: recordedSession?.imageUrl ?? '',
          preview: '',
          sessionTime: {
            name: SessionTime.MORNING,
            title: '5 - 12 AM',
            value: 'Morning'
          },
          description: recordedSession?.description ?? ''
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
                  recordedSessionCreateSuccess(data);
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
                    <StyledTypo1>Course Image</StyledTypo1>
                  </Grid>
                  <Grid item xs={12}>
                    <StyledTypo2>Suggested Dimensions: 760x420px</StyledTypo2>
                  </Grid>
                  <Grid item xs={12}>
                    <Upload
                      url={values.imageUrl}
                      imageView={true}
                      onComplete={({ preview, key }: any) => {
                        setFieldValue('imageUrl', key);
                        setFieldValue('preview', key);
                      }}
                    />
                  </Grid>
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
                  <Grid item xs={12}>
                    <Field
                      name="sessionTime"
                      component={Autocomplete}
                      options={allSession}
                      getOptionLabel={(option: any) => option.value}
                      style={{ width: 300 }}
                      renderInput={(params: AutocompleteRenderInputParams) => (
                        <MuiTextField
                          {...params}
                          // We have to manually set the corresponding fields on the input component
                          name="sessionTime"
                          error={
                            touched['sessionTime'] && !!errors['sessionTime']
                          }
                          label="Autocomplete"
                          variant="outlined"
                        />
                      )}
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
