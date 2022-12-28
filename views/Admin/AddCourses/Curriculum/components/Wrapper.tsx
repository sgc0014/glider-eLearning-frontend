import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Typography
} from '@mui/material';
import ConfirmationDialog from 'components/Confirmation';
import { Field } from 'formik';
import React from 'react';

function Wrapper({ children, title, handleDelete, values, submitForm }: any) {
  const [openModal, setOpenModal] = React.useState(false);

  const redirect = () => {
    setOpenModal(true);
  };
  return (
    <Box>
      <Box
        display={'flex'}
        alignItems={'center'}
        justifyContent={'space-between'}
        mb={'10px'}
      >
        <Typography>{title ?? `New lesson`}</Typography>
        <Box
          display={'flex'}
          alignItems={'center'}
          justifyContent={'space-around'}
          gap={'15px'}
          mt={'10px'}
        >
          {/* <FormGroup>
            <FormControlLabel
              control={<Checkbox defaultChecked />}
              label="Draft"
            />
          </FormGroup> */}
          <Button
            variant="contained"
            onClick={() => setOpenModal(true)}
            color={'secondary'}
          >
            Delete
          </Button>
          <ConfirmationDialog
            setOpenModal={setOpenModal}
            openModal={openModal}
            acceptText={'Confirm'}
            rejectText={'Cancel'}
            title={'Are you sure you want to delete the content?'}
            handleConfirm={() => {
              handleDelete();
              setOpenModal(false);
            }}
          />
          <Field>
            {({ form }: any) => (
              <Button
                type={'submit'}
                onClick={() => {
                  submitForm();
                }}
                variant="contained"
                color={'primary'}
                disabled={form?.isSubmitting}
              >
                Save
              </Button>
            )}
          </Field>
        </Box>
      </Box>
      {children}
      <Box
        display={'flex'}
        alignItems={'center'}
        justifyContent={'flex-end'}
        gap={'15px'}
        mt={'10px'}
      >
        {/* <FormGroup>
          <FormControlLabel
            control={<Checkbox defaultChecked />}
            label="Draft"
          />
        </FormGroup> */}
        <Button variant="contained" onClick={handleDelete} color={'secondary'}>
          Delete
        </Button>
        <Field>
          {({ form }: any) => (
            <Button
              onClick={() => {
                submitForm();
              }}
              variant="contained"
              color={'primary'}
              disabled={form?.isSubmitting}
            >
              Save
            </Button>
          )}
        </Field>
      </Box>
    </Box>
  );
}

export default Wrapper;
