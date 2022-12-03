import { Box, Button, FormGroup, FormLabel, Typography } from '@mui/material';
import { useMutation } from '@tanstack/react-query';
import { signIn } from 'api/api';
import { useStoreActions } from 'easy-peasy';
import { Field, Form, Formik } from 'formik';
import { TextField } from 'formik-mui';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React from 'react';

function Login() {
  const { openAlert } = useStoreActions((actions: any) => actions.alert);
  const { signInSuccess } = useStoreActions((actions: any) => actions.auth);

  const mutation: any = useMutation({
    mutationFn: (params) => {
      return signIn(params);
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
          Login
        </Typography>
      </Box>
      <Formik
        initialValues={{
          username: '',
          password: ''
        }}
        onSubmit={(values, { setSubmitting, setFieldValue, resetForm }) => {
          try {
            mutation.mutate(values, {
              onSuccess: (data: any) => {
                openAlert({
                  severity: 'success',
                  message: 'Course created.'
                });
                signInSuccess(data);
                resetForm();

                router.push('/');
                setSubmitting(false);
              },
              onError: (data: any) => {
                openAlert({
                  severity: 'error',
                  message: 'Course created.'
                });

                resetForm();

                setSubmitting(false);
              }
            });
          } catch (error) {
            setSubmitting(false);
          }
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
                    <Typography>Email address</Typography>
                  </FormLabel>

                  <Field
                    component={TextField}
                    name={`username`}
                    inputProps={{ style: { background: '#D9D9D9' } }}
                    fullWidth
                  />
                </FormGroup>
                <FormGroup>
                  <FormLabel>
                    <Typography>Password</Typography>
                  </FormLabel>
                  <Field
                    component={TextField}
                    name={`password`}
                    inputProps={{ style: { background: '#D9D9D9' } }}
                    fullWidth
                  />
                </FormGroup>
                <Box textAlign={'right'}>
                  <Link href={'/forgot-password'}>
                    <Typography
                      fontWeight={'500'}
                      variant={'subtitle2'}
                      color={'primary'}
                    >
                      Forgot Password ?
                    </Typography>
                  </Link>
                </Box>
                <Box>
                  <Button
                    fullWidth
                    type={'submit'}
                    variant={'contained'}
                    color={'primary'}
                  >
                    Login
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

export default Login;
