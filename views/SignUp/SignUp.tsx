import {
  Box,
  Button,
  Divider,
  FormGroup,
  FormLabel,
  Grid,
  Typography
} from '@mui/material';
import { Field, Form, Formik } from 'formik';
import { TextField } from 'formik-mui';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

function SignUp() {
  return (
    <Box pt={'30px'}>
      <Grid spacing={2} container>
        <Grid item xs={6}>
          <Box bgcolor={'#0064534D'} padding={3}>
            <Image
              width={'457px'}
              height={'387px'}
              src={'/images/signup.png'}
              objectFit={'cover'}
              layout={'fixed'}
              alt={'signup'}
            />
          </Box>
        </Grid>
        <Grid item xs={6}>
          <Formik
            initialValues={{
              email: '',
              password: ''
            }}
            onSubmit={(values, { setSubmitting, setFieldValue }) => {
              setSubmitting(false);
            }}
          >
            {({ values, setFieldValue, submitForm, errors }) => {
              return (
                <Form>
                  <Grid spacing={3} container>
                    <Grid item xs={12}>
                      <Box textAlign={'right'}>
                        <Typography color={'primary'} variant="h3" gutterBottom>
                          Sign up to Glider online platform
                        </Typography>
                        <Divider />
                      </Box>
                    </Grid>
                    <Grid spacing={2} container item xs={12}>
                      <Grid item xs={6}>
                        <FormGroup>
                          <FormLabel>
                            <Typography>First Name</Typography>
                          </FormLabel>

                          <Field
                            component={TextField}
                            name={`firstName`}
                            inputProps={{ style: { background: '#D9D9D9' } }}
                            fullWidth
                          />
                        </FormGroup>
                      </Grid>
                      <Grid item xs={6}>
                        <FormGroup>
                          <FormLabel>
                            <Typography>Last Name</Typography>
                          </FormLabel>

                          <Field
                            component={TextField}
                            name={`email`}
                            inputProps={{ style: { background: '#D9D9D9' } }}
                            fullWidth
                          />
                        </FormGroup>
                      </Grid>
                    </Grid>
                    <Grid spacing={2} container item xs={12}>
                      <Grid item xs={6}>
                        <FormGroup>
                          <FormLabel>
                            <Typography>First Name</Typography>
                          </FormLabel>

                          <Field
                            component={TextField}
                            name={`firstName`}
                            inputProps={{ style: { background: '#D9D9D9' } }}
                            fullWidth
                          />
                        </FormGroup>
                      </Grid>
                      <Grid item xs={6}>
                        <FormGroup>
                          <FormLabel>
                            <Typography>Last Name</Typography>
                          </FormLabel>

                          <Field
                            component={TextField}
                            name={`email`}
                            inputProps={{ style: { background: '#D9D9D9' } }}
                            fullWidth
                          />
                        </FormGroup>
                      </Grid>
                    </Grid>
                    <Grid spacing={2} container item xs={12}>
                      <Grid item xs={6}>
                        <FormGroup>
                          <FormLabel>
                            <Typography>First Name</Typography>
                          </FormLabel>

                          <Field
                            component={TextField}
                            name={`firstName`}
                            inputProps={{ style: { background: '#D9D9D9' } }}
                            fullWidth
                          />
                        </FormGroup>
                      </Grid>
                      <Grid item xs={6}>
                        <FormGroup>
                          <FormLabel>
                            <Typography>Last Name</Typography>
                          </FormLabel>

                          <Field
                            component={TextField}
                            name={`email`}
                            inputProps={{ style: { background: '#D9D9D9' } }}
                            fullWidth
                          />
                        </FormGroup>
                      </Grid>
                    </Grid>
                    <Grid xs={12} item>
                      <Box textAlign={'right'}>
                        <Button
                          type={'submit'}
                          variant={'contained'}
                          color={'primary'}
                        >
                          Sign Up
                        </Button>
                      </Box>
                    </Grid>
                  </Grid>
                </Form>
              );
            }}
          </Formik>
        </Grid>
      </Grid>
    </Box>
  );
}

export default SignUp;
