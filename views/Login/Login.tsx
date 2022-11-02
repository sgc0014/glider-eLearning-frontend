import { useMutation } from '@apollo/client';
import { Box, Button, FormGroup, FormLabel, Typography } from '@mui/material';
import { LOGIN } from 'apollo/query';
import { Field, Form, Formik } from 'formik';
import { TextField } from 'formik-mui';
import Link from 'next/link';
import React from 'react';

function Login() {
  const [loginUser] = useMutation(LOGIN);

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
          email: '',
          password: ''
        }}
        onSubmit={(values, { setSubmitting, setFieldValue }) => {
          loginUser({
            variables: {
              ...values
            }
          });
          setSubmitting(false);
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
                    name={`email`}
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
                    name={`Password`}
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
