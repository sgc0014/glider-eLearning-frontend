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
import { updateMe, updateMyPassword } from 'api/api';
import Upload from 'components/Upload';
import { useStoreActions } from 'easy-peasy';
import { Field, Form, Formik } from 'formik';
import { TextField } from 'formik-mui';
import React from 'react';
import * as Yup from 'yup';

const StyledTypo1 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '17px',
  fontWeight: '400',
  fontFamily: 'Inter',
  color: theme.palette.common.black
}));
function CompanyProfile() {
  const { openAlert } = useStoreActions((actions: any) => actions.alert);

  const updateProfile: any = useMutation({
    mutationFn: (params) => {
      return updateMyPassword(params);
    }
  });
  return (
    <Formik
      enableReinitialize
      initialValues={{
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
      }}
      validationSchema={Yup.object({
        newPassword: Yup.string().required('Password is required'),
        confirmPassword: Yup.string().oneOf(
          [Yup.ref('newPassword'), null],
          'Passwords must match'
        )
      })}
      onSubmit={(values, { setSubmitting, setFieldValue, resetForm }) => {
        updateProfile.mutate(
          {
            ...values
          },
          {
            onSuccess: (data: any) => {
              resetForm();
              console.log('data', data);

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
              <Grid item xs={12}>
                <Box pb={'10px'}>
                  <FormLabel>
                    <StyledTypo1>Old Password</StyledTypo1>
                  </FormLabel>
                </Box>
                <Field
                  component={TextField}
                  fullWidth
                  type={'password'}
                  name="oldPassword"
                  placeholder="Old Password"
                />
              </Grid>
              <Grid item xs={12}>
                <Box pb={'10px'}>
                  <FormLabel>
                    <StyledTypo1>New Password</StyledTypo1>
                  </FormLabel>
                </Box>
                <Field
                  component={TextField}
                  fullWidth
                  type={'password'}
                  name="newPassword"
                  placeholder="New Password"
                />
              </Grid>
              <Grid item xs={12}>
                <Box pb={'10px'}>
                  <FormLabel>
                    <StyledTypo1>Confirm Password</StyledTypo1>
                  </FormLabel>
                </Box>
                <Field
                  component={TextField}
                  fullWidth
                  type={'password'}
                  name="confirmPassword"
                  placeholder="Confirm Password"
                />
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
