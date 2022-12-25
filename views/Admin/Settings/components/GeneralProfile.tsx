import {
  Box,
  Button,
  FormLabel,
  Grid,
  Typography,
  TypographyProps,
  styled
} from '@mui/material';
import { useMutation } from '@tanstack/react-query';
import { updateMe } from 'api/api';
import Upload from 'components/Upload';
import { useStoreActions } from 'easy-peasy';
import { Field, Form, Formik } from 'formik';
import { TextField } from 'formik-mui';
import React from 'react';

const StyledTypo1 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '17px',
  fontWeight: '400',
  fontFamily: 'Inter',
  color: theme.palette.common.black
}));
function CompanyProfile({ userProfile }: any) {
  const { openAlert } = useStoreActions((actions: any) => actions.alert);
  const { updateProfile:updateProfileState } = useStoreActions((actions: any) => actions.auth);
  const updateProfile: any = useMutation({
    mutationFn: (params) => {
      return updateMe(params);
    }
  });

  return (
    <Formik
      enableReinitialize
      initialValues={{
        name: userProfile?.name ?? '',
        email: userProfile?.email ?? '',
        description: userProfile?.description ?? '',
        phonenumber: userProfile?.phonenumber ?? '',
        address: userProfile?.address ?? ''
      }}
      onSubmit={(values, { setSubmitting, setFieldValue, resetForm }) => {
        updateProfile.mutate(
          {
            ...values
          },
          {
            onSuccess: (data: any) => {
              resetForm();
              console.log('data', data);
              updateProfileState(data);

              openAlert({
                severity: 'success',
                message: 'Info updated'
              });
            }
          }
        );
        setSubmitting(false);
      }}
    >
      {({ values, setFieldValue, submitForm, errors }) => {
        return (
          <Form>
            <Grid spacing={2} container>
              <Grid xs={6} container item spacing={2}>
                <Grid item xs={12}>
                  <Box pb={'10px'}>
                    <FormLabel>
                      <StyledTypo1>Name</StyledTypo1>
                    </FormLabel>
                  </Box>
                  <Field
                    component={TextField}
                    fullWidth
                    name="name"
                    placeholder="Full name"
                  />
                </Grid>
                <Grid item xs={12}>
                  <Box pb={'10px'}>
                    <FormLabel>
                      <StyledTypo1>Phone Number</StyledTypo1>
                    </FormLabel>
                  </Box>
                  <Field
                    component={TextField}
                    fullWidth
                    name="phonenumber"
                    placeholder="Phone number"
                    type={'number'}
                  />
                </Grid>
              </Grid>
              <Grid xs={6} container item spacing={2}>
                <Grid item xs={12}>
                  <Box pb={'10px'}>
                    <FormLabel>
                      <StyledTypo1>Email</StyledTypo1>
                    </FormLabel>
                  </Box>
                  <Field
                    component={TextField}
                    fullWidth
                    name="email"
                    placeholder="email"
                  />
                </Grid>
                <Grid item xs={12}>
                  <Box>
                    <FormLabel>
                      <StyledTypo1>Address</StyledTypo1>
                    </FormLabel>
                  </Box>
                  <Field
                    component={TextField}
                    fullWidth
                    name="address"
                    placeholder="Address"
                  />
                </Grid>
              </Grid>
              <Grid xs={12} item>
                <Box>
                  <Button type="submit" variant="contained">
                    Save
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Form>
        );
      }}
    </Formik>
  );
}

export default CompanyProfile;
