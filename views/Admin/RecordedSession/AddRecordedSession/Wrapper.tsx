import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Typography
} from '@mui/material';
import React from 'react';

function Wrapper({
  children,
  title,
  handleDelete,
  values,
  submitForm,
  loading
}: any) {
  return (
    <Box>
      <Box
        display={'flex'}
        alignItems={'center'}
        justifyContent={'space-between'}
        mb={'10px'}
      >
        <Typography>{title ?? `Recorded Session`}</Typography>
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
            onClick={handleDelete}
            color={'secondary'}
          >
            Delete
          </Button>
          <Button
            onClick={() => {
              submitForm();
            }}
            variant="contained"
            color={'primary'}
            disabled={loading}
          >
            Save
          </Button>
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
        <Button
          onClick={() => {
            submitForm();
          }}
          variant="contained"
          color={'primary'}
          disabled={loading}

        >
          Save
        </Button>
      </Box>
    </Box>
  );
}

export default Wrapper;
