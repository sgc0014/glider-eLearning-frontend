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
  AutocompleteRenderInputParams,
  Checkbox,
  Button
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
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';
import { isArray, isEmpty } from 'lodash';
import Link from 'next/link';
import moment from 'moment';
import { useRouter } from 'next/router';
import useFetchAdminRecordedSessionDetails from 'hooks/useFetchAdminRecordedSessionDetails';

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
  const router = useRouter();
  const id = router.query.slug;

  useFetchAdminRecordedSessionDetails({ courseId: id });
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
    mutationFn: (params: any) => {
      delete params?.instructors;
      if (!isEmpty(recordedSession)) {
        return updateRecordedSession({ ...params, id: recordedSession?.id });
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
  {
    console.log(
      'sdsd',
      recordedSession?.instructors
        ? instructors.find(
            (el: any) => el?.id === recordedSession?.instructorId
          )
        : ''
    );
  }
  return (
    <Fragment>
      <Formik
        enableReinitialize
        initialValues={{
          title: recordedSession?.title ?? '',
          fileName: '',
          instructors: recordedSession?.instructorId
            ? instructors.find(
                (el: any) => el?.id === recordedSession?.instructorId
              )
            : '' ?? '',
          // imageUrl: recordedSession?.imageUrl ?? '',
          videoUrl: recordedSession?.videoUrl ?? '',

          // preview: '',
          sessionTime: {
            name: SessionTime.MORNING,
            title: '5 - 12 AM',
            value: 'Morning'
          },
          postedDate: recordedSession?.postedDate ?? '',
          description: recordedSession?.description ?? '',
          attachments: recordedSession?.attachments ?? ''
        }}
        // validationSchema={Yup.object({
        //   title: Yup.string()
        //     .required('Title is required')
        //     .max(160, 'Maximum 160 characters allowed'),
        //   // instructors: Yup.string()
        //   //   .required('Instructor is required')
        //   //   .max(160, 'Maximum 160 characters allowed'),
        //   imageUrl: Yup.string(),
        //   description: Yup.string()
        //     .required('Description is required')
        //     .max(160, 'Maximum 160 characters allowed')
        // })}
        onSubmit={async (values: any, { resetForm }) => {
          try {
            console.log(values);
            mutation.mutate(
              {
                ...values,
                instructorId: values.instructors
                  ? values.instructors?.id
                  : null,
                sessionTime: values?.sessionTime?.name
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
                  router.push('/manage/recorded-session');
                }
              }
            );
          } catch (error) {
            openAlert({
              severity: 'error',
              message: 'Something went wrong'
            });
          }
        }}
      >
        {({
          isSubmitting,
          errors,
          touched,
          values,
          setFieldValue,
          submitForm
        }: FormikProps<any>) => {
          const handleUpload = ({ preview, key }: any) => {
            setFieldValue('attachments', key);
          };
          console.log(values);
          return (
            <Wrapper submitForm={submitForm}>
              <Card>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <StyledTypo1>Course Image</StyledTypo1>
                  </Grid>
                  {/* <Grid item xs={12}>
                    <StyledTypo2>Suggested Dimensions: 760x420px</StyledTypo2>
                  </Grid> */}
                  {/* <Grid item xs={12}>
                    <Upload
                      url={values.imageUrl}
                      imageView={true}
                      onComplete={({ preview, key, fileName }: any) => {
                        setFieldValue('imageUrl', key);
                        setFieldValue('preview', key);
                        setFieldValue(`fileName`, fileName ?? 'name');
                      }}
                    />
                  </Grid> */}
                  <Grid item xs={12}>
                    <FormLabel>
                      <StyledTypo1>Title</StyledTypo1>
                    </FormLabel>
                    <Field
                      component={TextField}
                      name={`title`}
                      fullWidth
                      placeholder="Enter Session title"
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
                      placeholder="Enter URL"
                    />
                  </Grid>
                  {/* <Grid item xs={12}>
                    <Upload type="video" />
                  </Grid> */}
                  {console.log()}
                  {values.attachments && (
                    <Grid item xs={12}>
                      <Link
                        href={
                          isArray(values?.attachments)
                            ? values?.attachments[0]
                            : values?.attachments.includes('https')
                            ? values?.attachments
                            : process.env.IMAGE_URL + values?.attachments
                        }
                        passHref
                      >
                        <a target="_blank" rel="noopener noreferrer">
                          <Button>
                            {values.attachment ?? 'Download Notes'}
                          </Button>
                        </a>
                      </Link>
                    </Grid>
                  )}
                  <Grid item xs={12}>
                    <Upload
                      type="pdf"
                      infoText="You can upload files with the extension: pdf"
                      quickInfo=""
                      fileType="application/pdf"
                      onComplete={handleUpload}
                      title={'Lecture handouts'}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <Field
                      name="sessionTime"
                      component={Autocomplete}
                      options={allSession}
                      getOptionLabel={(option: any) => option.value}
                      fullWidth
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
                          fullWidth
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <LocalizationProvider dateAdapter={AdapterMoment}>
                      <DatePicker
                        label="Posted Date"
                        value={values.postedDate}
                        onChange={(newValue) => {
                          setFieldValue(
                            'postedDate',
                            moment(newValue).format('YYYY-MM-DD')
                          );
                        }}
                        renderInput={(params: any) => (
                          <MuiTextField {...params} fullWidth error="" />
                        )}
                      />
                    </LocalizationProvider>
                  </Grid>
                  <Grid item xs={6}>
                    <Field
                      name="instructors"
                      component={Autocomplete}
                      options={instructors}
                      getOptionLabel={(option: any) => option?.name}
                      style={{ width: 300 }}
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
                            <Typography variant="body2" color="textSecondary">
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
              </Card>
            </Wrapper>
          );
        }}
      </Formik>
    </Fragment>
  );
}

export default AddRecordedSession;
