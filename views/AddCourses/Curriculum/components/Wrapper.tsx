import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Typography
} from '@mui/material';
import React from 'react';

function Wrapper({ children, title, handleClose }: any) {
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
          <FormGroup>
            <FormControlLabel
              control={<Checkbox defaultChecked />}
              label="Draft"
            />
          </FormGroup>
          <Button variant="contained" onClick={handleClose} color={'secondary'}>
            Discard changes
          </Button>
          <Button variant="contained" color={'primary'}>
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
        <FormGroup>
          <FormControlLabel
            control={<Checkbox defaultChecked />}
            label="Draft"
          />
        </FormGroup>
        <Button onClick={handleClose} variant="contained" color={'secondary'}>
          Discard changes
        </Button>
        <Button variant="contained" color={'primary'}>
          Save
        </Button>
      </Box>
    </Box>
  );
}

export default Wrapper;
