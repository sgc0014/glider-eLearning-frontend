import { Box, Button, FormGroup, FormLabel, Typography } from '@mui/material';
import { Field, Form, Formik } from 'formik';
import { TextField } from 'formik-mui';
import React from 'react';

function ForgotPassword() {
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
          Forgot your Password ?
        </Typography>
      </Box>
      <Formik
        initialValues={{
          email: ''
        }}
        onSubmit={(values, { setSubmitting, setFieldValue }) => {
          setSubmitting(false);
        }}
      >
        {({ values, setFieldValue, submitForm, errors }) => {
          console.log(values);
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

                <Box>
                  <Button
                    fullWidth
                    type={'submit'}
                    variant={'contained'}
                    color={'primary'}
                  >
                    Proceed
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

export default ForgotPassword;
