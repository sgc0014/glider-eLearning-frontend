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
import DeleteIcon from '@mui/icons-material/Delete';

const StyledTypo1 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '17px',
  fontWeight: '400',
  fontFamily: 'Inter',
  color: theme.palette.common.black
}));
function DeleteConfirmation({
  isStudent,
  openModal,
  activeId,
  setActiveId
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
  };
  const handleOpen = () => {
    setOpen(true);
    setActiveId(null);
  };

  const { openAlert } = useStoreActions((actions: any) => actions.alert);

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
            <Button color={'error'} variant="contained">
              Delete
            </Button>
            <Button variant="contained">Cancel</Button>
          </Box>
        </DialogContent>
      </Dialog>
    </Fragment>
  );
}

export default DeleteConfirmation;
