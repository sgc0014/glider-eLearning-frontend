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
import { createUsers, deleteCourse, deleteUsers, updateUsers } from 'api/api';
import { UserRole } from 'constant';
import { useStoreActions, useStoreState } from 'easy-peasy';
import { Field, Form, Formik } from 'formik';
import { TextField } from 'formik-mui';
import React, { Fragment } from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import { useRouter } from 'next/router';

function DeleteConfirmation({
  openModal,
  activeId,
  setActiveId,
  setOpenModal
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
  };
  const handleOpen = () => {
    setOpen(true);
    setActiveId(null);
    setOpenModal(true);
  };
  const router = useRouter();

  const { openAlert } = useStoreActions((actions: any) => actions.alert);
  const { course } = useStoreState((state: any) => state.adminCourses);

  const { courseCreateSuccess, courseDeleteSuccess } = useStoreActions(
    (actions: any) => actions.adminCourses
  );
  const deleteMutation: any = useMutation({
    mutationFn: (params) => {
      return deleteCourse(params);
    }
  });
  const handleDelete = () => {
    deleteMutation.mutate(course?.id, {
      onSuccess: (data: any) => {
        courseDeleteSuccess(course);
        openAlert({
          severity: 'success',
          message: 'Course deleted.'
        });
        router.push('/manage/dashboard');
      }
    });
  };
  return (
    <Fragment>
      {/* <Button onClick={handleOpen} variant="contained">
        Delete {isStudent ? 'Student' : ' Instructor'}
      </Button> */}

      <Dialog onClose={handleClose} open={open}>
        {/* <DialogTitle>Set backup account</DialogTitle> */}
        <DialogContent>
          <Box display={'flex'} gap={'23px'}>
            <DeleteIcon sx={{ fill: '#FF0000' }} />
            <Typography sx={{ color: '#FF0000' }}>
              Are you sure want to delete student ?
            </Typography>
          </Box>
          <Box
            justifyContent={'center'}
            mt={'53px'}
            display={'flex'}
            gap={'26px'}
          >
            <Button onClick={handleDelete} color={'error'} variant="contained">
              Delete
            </Button>
            <Button onClick={handleClose} variant="contained">
              Cancel
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
    </Fragment>
  );
}

export default DeleteConfirmation;
