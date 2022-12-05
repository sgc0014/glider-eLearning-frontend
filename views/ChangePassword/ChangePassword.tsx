import { Box, Button, FormGroup, FormLabel, Typography } from '@mui/material';
import { useMutation } from '@tanstack/react-query';
import { changePassword, signIn } from 'api/api';
import { useStoreActions } from 'easy-peasy';
import { Field, Form, Formik } from 'formik';
import { TextField } from 'formik-mui';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React from 'react';
import * as Yup from 'yup';

function ChangePassword() {
  const { openAlert } = useStoreActions((actions: any) => actions.alert);
  const { loadUser } = useStoreActions((actions: any) => actions.auth);

  const mutation: any = useMutation({
    mutationFn: (params) => {
      return changePassword(params);
    }
  });
  const router = useRouter();
  return (
    <Box
      display={'flex'}
      justifyContent={'center'}
      alignItems={'center'}
      flexDirection={'column'}
      width={'100%'}
    >
      <Box m={'30px 0'} width={'100%'} textAlign={'center'}>
        <Typography color={'primary'} variant="h3" gutterBottom>
          Change Password
        </Typography>
      </Box>
      <Formik
        initialValues={{
          oldPassword: '',
          newPassword: '',
          confirmPassword: ''
        }}
        validationSchema={Yup.object({
          oldPassword: Yup.string()
            .required('Password is Required')
            .min(6, 'password must be minimum of 6 character')
            .max(32, 'password must not exceed maximum of 32 characters'),
          newPassword: Yup.string()
            .required('Password is Required')
            .min(6, 'password must be minimum of 6 character')
            .max(32, 'password must not exceed maximum of 32 characters'),
          confirmPassword: Yup.lazy(() => {
            return Yup.string()
              .required('Please add your confirm password')
              .oneOf([Yup.ref('newPassword'), null], 'Passwords must match');
          })
        })}
        onSubmit={(values, { setSubmitting, setFieldValue, resetForm }) => {
          mutation.mutate(values, {
            onSuccess: (data: any) => {
              openAlert({
                severity: 'success',
                message: 'Password Changed Successfully. Pleaase sign in again'
              });
              resetForm();
              localStorage.removeItem('access_token');
              localStorage.removeItem('userProfile');
              router.push('/login');
              setSubmitting(false);
            },
            onError: (data: any) => {
              console.log(data);
              openAlert({
                severity: 'error',
                message: 'Incorrect password'
              });

              resetForm();

              setSubmitting(false);
            }
          });
        }}
      >
        {({ values, setFieldValue, submitForm, errors }) => {
          return (
            <Form>
              <Box
                display={'flex'}
                justifyContent={'center'}
                flexDirection={'column'}
                margin={'0 auto'}
                width={'375px'}
                gap={'20px'}
              >
                <FormGroup>
                  <FormLabel>
                    <Typography>Old Password</Typography>
                  </FormLabel>

                  <Field
                    component={TextField}
                    name={`oldPassword`}
                    inputProps={{ style: { background: '#D9D9D9' } }}
                    fullWidth
                  />
                </FormGroup>
                <FormGroup>
                  <FormLabel>
                    <Typography>New Password</Typography>
                  </FormLabel>
                  <Field
                    component={TextField}
                    name={`newPassword`}
                    inputProps={{ style: { background: '#D9D9D9' } }}
                    fullWidth
                    type="password"
                  />
                </FormGroup>

                <FormGroup>
                  <FormLabel>
                    <Typography>Confirmation Password</Typography>
                  </FormLabel>
                  <Field
                    component={TextField}
                    name={`confirmPassword`}
                    inputProps={{ style: { background: '#D9D9D9' } }}
                    fullWidth
                    type="password"
                  />
                </FormGroup>

                <Box>
                  <Button
                    fullWidth
                    type={'submit'}
                    variant={'contained'}
                    color={'primary'}
                  >
                    Change Password
                  </Button>
                </Box>
              </Box>
            </Form>
          );
        }}
      </Formik>
    </Box>
  );
}

export default ChangePassword;
