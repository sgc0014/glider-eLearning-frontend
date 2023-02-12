import React, { Fragment, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';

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
  Button,
  IconButton
} from '@mui/material';
import { Box } from '@mui/system';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import { useMutation } from '@tanstack/react-query';
import { useStoreActions, useStoreState } from 'easy-peasy';
import { Field, Formik, FormikProps } from 'formik';
import { Autocomplete, TextField } from 'formik-mui';

import { isArray, isEmpty } from 'lodash';
import moment from 'moment';

import Upload from 'components/Upload';
import { SessionTime, UserRole } from 'constant';
import {
  createRecordedSession,
  updateRecordedSession,
  deleteRecordedSession
} from 'api/api';
import useFetchAdminRecordedSessionDetails from 'hooks/useFetchAdminRecordedSessionDetails';
import useFetchUsers from 'hooks/useUsersList';

import Wrapper from './Wrapper';
import * as Yup from 'yup';
import { Close } from '@mui/icons-material';
import ConfirmationDialog from 'components/Confirmation';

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
  const { recordedSessionCreateSuccess, recordedSessionDeleteSuccess } =
    useStoreActions((actions: any) => actions.adminRecordedSession);
  const { instructors } = useStoreState((actions: any) => actions.users);

  useFetchUsers({ role: UserRole.INSTRUCTOR });
  const { openAlert } = useStoreActions((actions: any) => actions.alert);

  const mutation: any = useMutation({
    mutationFn: (params: any) => {
      delete params?.instructors;
      if (!isEmpty(recordedSession && id)) {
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
      name: SessionTime.EVENING,
      title: ' 5 - 12 AM',
      value: 'Evening'
    }
    // {
    //   name: SessionTime.EARLY_MORNING,
    //   title: '5 - 8 AM',
    //   value: 'Early Morning'
    // },
    // {
    //   name: SessionTime.LATE_MORNING,
    //   title: ' 5 - 12 AM',
    //   value: 'Late Morning'
    // },
    // {
    //   name: SessionTime.EARLY_AFTERNOON,
    //   title: '11 - 12 AM',
    //   value: 'Early Afternoon'
    // },
    // {
    //   name: SessionTime.AFTERNOON,
    //   title: ' 5 - 12 AM',
    //   value: 'Afternoon'
    // },
    // {
    //   name: SessionTime.LATE_AFTERNOON,
    //   title: ' 5 - 12 AM',
    //   value: 'Late Afternoon'
    // },
    // {
    //   name: SessionTime.NIGHT,
    //   title: ' 5 - 12 AM',
    //   value: 'Night'
    // }
  ];
  const [openModal, setOpenModal] = React.useState(false);

  const deleteMutation: any = useMutation({
    mutationFn: (params) => {
      return deleteRecordedSession(params);
    }
  });
  const handleDelete = () => {
    deleteMutation.mutate(recordedSession?.id, {
      onSuccess: (data: any) => {
        recordedSessionDeleteSuccess(recordedSession);
        openAlert({
          severity: 'success',
          message: 'Recorded session deleted.'
        });
        router.push('/manage/recorded-session');
      }
    });
  };

  const [loading, setLoading] = React.useState(false);

  const getLoadingState = (loadState: boolean) => {
    setLoading(loadState);
  };
  return (
    <Fragment>
      <Formik
        enableReinitialize={true}
        initialValues={{
          title: (id ? recordedSession?.title : '') ?? '',
          fileName: '',
          instructors:
            (id
              ? recordedSession?.instructorId
                ? instructors.find(
                    (el: any) => el?.id === recordedSession?.instructorId
                  )
                : null
              : null) ?? null,
          videoUrl: (id ? recordedSession?.videoUrl : '') ?? '',

          sessionTime:
            id && recordedSession?.sessionTime
              ? allSession?.find(
                  (elem: any) => elem?.name === recordedSession?.sessionTime
                )
              : {
                  name: SessionTime.MORNING,
                  title: '5 - 12 AM',
                  value: 'Morning'
                },
          postedDate: (id ? recordedSession?.postedDate : '') ?? '',
          description: (id ? recordedSession?.description : '') ?? '',
          attachments: (id ? recordedSession?.attachments : []) ?? []
        }}
        validationSchema={Yup.object({
          title: Yup.string()
            .required('Title is required')
            .max(160, 'Maximum 160 characters allowed'),
          videoUrl: Yup.string()
            .required('Video is required'),
          description: Yup.string(),
          postedDate: Yup.string()
            .required('Date is required')
            .max(160, 'Maximum 160 characters allowed')
        })}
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
                    message: 'Recorded session created.'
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
          const handleUpload = (multipleUrl: any) => {
            let newUrl = multipleUrl.map((obj: any) => {
              return {
                filename: obj?.fileName,
                filePath: obj?.key,
                url: obj?.preview
              };
            });
            console.log('values', values);
            const oldAttachment =
              typeof values.attachments === 'string' &&
              !!values.attachments.length
                ? JSON.parse(values.attachments)
                : values.attachments;
            setFieldValue(
              `attachments`,
              values.attachments
                ? JSON.stringify([...oldAttachment, ...newUrl])
                : JSON.stringify(newUrl)
            );
          };
          let parsedAttachment =
            values.attachments &&
            typeof values.attachments === 'string' &&
            !!values.attachments.length
              ? JSON.parse(values.attachments)
              : values.attachments;
          console.log('parsedAttachments', parsedAttachment, values);

          const handledelPdf = (index: any) => {
            parsedAttachment.splice(index, 1);
            setFieldValue(`attachments`, JSON.stringify(parsedAttachment));
          };
          return (
            <Wrapper
              handleDelete={() => setOpenModal(true)}
              submitForm={submitForm}
              loading={loading}
            >
              <ConfirmationDialog
                setOpenModal={setOpenModal}
                openModal={openModal}
                acceptText={'Confirm'}
                rejectText={'Cancel'}
                title={'Are you sure you want to delete this recorded session?'}
                handleConfirm={() => handleDelete()}
              />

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

                  {parsedAttachment &&
                    !!parsedAttachment.length &&
                    parsedAttachment.map((attachment: any, index: any) => (
                      <Grid key={attachment?.url} container item xs={12}>
                        <Grid key={attachment?.url} item xs={6}>
                          <Link href={attachment?.url ?? '/'} passHref>
                            <a target="_blank" rel="noopener noreferrer">
                              <Button>
                                {attachment.filename ?? 'Download PDF'}
                              </Button>
                            </a>
                          </Link>
                        </Grid>
                        <Grid key={attachment?.url} item xs={6}>
                          <IconButton onClick={() => handledelPdf(index)}>
                            <Close />
                          </IconButton>
                        </Grid>
                      </Grid>
                    ))}
                  <Grid item xs={12}>
                    <Upload
                      type="pdf"
                      infoText="You can upload files with the extension: pdf"
                      quickInfo=""
                      fileType="application/pdf"
                      onComplete={handleUpload}
                      title={'Lecture handouts'}
                      multiple
                      getLoadingState={getLoadingState}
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
                        onChange={(newValue: any) => {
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
