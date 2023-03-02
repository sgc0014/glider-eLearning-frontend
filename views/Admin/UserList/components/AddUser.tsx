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
import { useMutation } from '@tanstack/react-query';
import { createUsers, updateUsers } from 'api/api';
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
function AddUser({
  isStudent,
  openModal,
  activeId,
  setActiveId,
  setOpenModal,
  setIsOnlyView,
  isOnlyView
}: any) {
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    if (openModal) {
      setOpen(openModal);
    }
  }, [openModal]);

  const handleClose = () => {
    setOpen(false);
    setActiveId(null);
    setOpenModal(null);
    setIsOnlyView(false);
  };
  const handleOpen = () => {
    setOpen(true);
    setActiveId(null);
    setOpenModal(true);
  };

  const { openAlert } = useStoreActions((actions: any) => actions.alert);
  const { editUsersSuccess, deleteUsersSuccess } = useStoreActions(
    (actions: any) => actions.users
  );

  const createUserMutation: any = useMutation({
    mutationFn: (params) => {
      if (!activeId) {
        return createUsers(params);
      }
      return updateUsers(params);
    }
  });
  return (
    <Fragment>
      <Button onClick={handleOpen} variant="contained">
        Add {isStudent ? 'Student' : ' Instructor'}
      </Button>

      <Dialog onClose={handleClose} open={open}>
        <DialogContent>
          <Formik
            initialValues={{
              name: activeId?.name ?? '',
              email: activeId?.email ?? '',
              description: activeId?.description ?? '',
              phonenumber: activeId?.phonenumber ?? '',
              address: activeId?.address ?? ''
            }}
            onSubmit={(values, { setSubmitting, setFieldValue, resetForm }) => {
              console.log('isStudent', isStudent);
              createUserMutation.mutate(
                {
                  ...values,
                  email: values.email.toLowerCase().trim(),
                  role: !isStudent ? UserRole.INSTRUCTOR : UserRole.MEMBER,
                  id: activeId ? activeId?.id : null
                },
                {
                  onSuccess: (data: any) => {
                    resetForm();
                    editUsersSuccess(data);
                    if (!activeId) {
                      openAlert({
                        severity: 'success',
                        message: 'User created.'
                      });
                    } else {
                      openAlert({
                        severity: 'success',
                        message: 'User updated.'
                      });
                    }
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
                          disabled={isOnlyView}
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
                          disabled={isOnlyView}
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
                          disabled={isOnlyView || activeId}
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
                          disabled={isOnlyView}
                          fullWidth
                          name="address"
                          placeholder="Address"
                        />
                      </Grid>
                    </Grid>
                  </Grid>
                  <Box mt={'20px'} display={'flex'} gap={'30px'}>
                    {!isOnlyView && (
                      <Button type="submit" variant="contained">
                        Save
                      </Button>
                    )}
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
