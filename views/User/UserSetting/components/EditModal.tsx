import {
  Button,
  Dialog,
  DialogContent,
  FormLabel,
  Grid,
  Typography
} from '@mui/material';
import { Box, TypographyProps, styled } from '@mui/system';
import { useMutation } from '@tanstack/react-query';
import { updateMe } from 'api/api';
import { UserRole } from 'constant';
import { useStoreActions } from 'easy-peasy';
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
const StyledTypo2 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '24px',
  lineHeight: '29px',
  fontWeight: '600',
  fontFamily: 'Inter',
  marginBottom: '25px'
}));
function EditUser({ userProfile }: any) {
  const [open, setOpen] = React.useState(false);
  console.log('userProfile', userProfile);
  const handleClose = () => {
    setOpen(false);
  };
  const handleOpen = () => {
    setOpen(true);
  };

  const { openAlert } = useStoreActions((actions: any) => actions.alert);
  const { updateProfile: updateProfileState } = useStoreActions(
    (actions: any) => actions.auth
  );

  const createUserMutation: any = useMutation({
    mutationFn: (params) => {
      return updateMe(params);
    }
  });
  return (
    <Fragment>
      <Button variant={'outlined'} onClick={handleOpen}>
        Edit Profile
      </Button>

      <Dialog onClose={handleClose} open={open}>
        <DialogContent>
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
              createUserMutation.mutate(
                {
                  name: values?.name ?? '',
                  description: values?.description ?? '',
                  phonenumber: values?.phonenumber ?? '',
                  address: values?.address ?? '',
                  role: UserRole.MEMBER,
                  id: values ? userProfile?.id : null
                },
                {
                  onSuccess: (data: any) => {
                    resetForm();
                    updateProfileState(data);
                    openAlert({
                      severity: 'success',
                      message: 'Profile updated.'
                    });
                    handleClose();
                  }
                }
              );
              setSubmitting(false);
            }}
          >
            {({ values, setFieldValue, submitForm, errors }) => {
              return (
                <Form>
                  <StyledTypo2 color="primary">Edit Profile</StyledTypo2>

                  <Grid spacing={2} container>
                    <Grid xs={6} container item spacing={2}>
                      <Grid item xs={12}>
                        <Box pb={'10px'}>
                          <FormLabel>
                            <StyledTypo1>Student Name</StyledTypo1>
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
                          disabled={true}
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
                    {
                      <Button type="submit" variant="contained">
                        Save
                      </Button>
                    }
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

export default EditUser;
