import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  FormLabel,
  Grid,
  List,
  Typography
} from '@mui/material';
import { Box, styled, TypographyProps } from '@mui/system';
import { Field, Form, Formik } from 'formik';
import { TextField } from 'formik-mui';
import React, { Fragment } from 'react';

const StyledTypo1 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '17px',
  fontWeight: '400',
  fontFamily: 'Inter',
  color: theme.palette.common.black
}));
function AddUser({ isStudent }: any) {
  const [open, setOpen] = React.useState(false);
  const handleClose = () => {
    setOpen(false);
  };
  const handleOpen = () => {
    setOpen(true);
  };
  return (
    <Fragment>
      <Button onClick={handleOpen} variant="contained">
        Add {isStudent ? 'Student' : ' Instructor'}
      </Button>

      <Dialog onClose={handleClose} open={open}>
        <DialogTitle>Set backup account</DialogTitle>
        <DialogContent>
          <Formik
            initialValues={{
              name: '',
              password: '',
              email: '',
              description: '',
              phonenumber: '',
              address: ''
            }}
            onSubmit={(values, { setSubmitting, setFieldValue }) => {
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
                            <StyledTypo1>
                              {isStudent ? 'Student' : 'Instructor'} Name
                            </StyledTypo1>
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
                        <Box pb={'10px'}>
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
                  </Grid>
                  <Box mt={'20px'} display={'flex'} gap={'30px'}>
                    <Button type="submit" variant="contained">
                      Save
                    </Button>
                    <Button onClick={handleClose} variant="contained">
                      close
                    </Button>
                  </Box>
                </Form>
              );
            }}
          </Formik>
        </DialogContent>
      </Dialog>
    </Fragment>
  );
}

export default AddUser;
