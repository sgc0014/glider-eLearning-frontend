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
import { updateMyPassword } from 'api/api';
import { useStoreActions } from 'easy-peasy';
import { Field, Form, Formik } from 'formik';
import { TextField } from 'formik-mui';
import React, { Fragment } from 'react';
import * as Yup from 'yup';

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
function ChangePassword() {
  const [open, setOpen] = React.useState(false);
  const handleClose = () => {
    setOpen(false);
  };
  const handleOpen = () => {
    setOpen(true);
  };

  const { openAlert } = useStoreActions((actions: any) => actions.alert);
  const { editUsersSuccess, deleteUsersSuccess } = useStoreActions(
    (actions: any) => actions.users
  );

  const changePasswordMutation: any = useMutation({
    mutationFn: (params) => {
      return updateMyPassword(params);
    }
  });
  return (
    <Fragment>
      <Button variant={'contained'} onClick={handleOpen}>
        Change Password
      </Button>

      <Dialog onClose={handleClose} open={open}>
        <DialogContent>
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
              changePasswordMutation.mutate(
                {
                  ...values
                },
                {
                  onSuccess: (data: any) => {
                    resetForm();
                    editUsersSuccess(data);
                    openAlert({
                      severity: 'success',
                      message: 'User updated.'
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
                  <StyledTypo2 color="primary">Change Password</StyledTypo2>

                  <Grid spacing={2} container>
                    <Grid xs={12} container item spacing={2}>
                      <Grid item xs={12}>
                        <Box pb={'10px'}>
                          <FormLabel>
                            <StyledTypo1>Old Password</StyledTypo1>
                          </FormLabel>
                        </Box>
                        <Field
                          component={TextField}
                          fullWidth
                          name="oldPassword"
                          placeholder="Old Password"
                          type="password"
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
                          name="newPassword"
                          placeholder="New Password"
                          type="password"
                        />
                      </Grid>
                    </Grid>
                    <Grid xs={12} container item spacing={2}>
                      <Grid item xs={12}>
                        <Box pb={'10px'}>
                          <FormLabel>
                            <StyledTypo1>Confirm Password</StyledTypo1>
                          </FormLabel>
                        </Box>
                        <Field
                          component={TextField}
                          fullWidth
                          name="confirmPassword"
                          placeholder="Confirm Password"
                          type="password"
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

export default ChangePassword;
