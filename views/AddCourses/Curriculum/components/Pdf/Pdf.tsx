import {
  Box,
  Button,
  Card,
  Checkbox,
  FormControlLabel,
  FormGroup,
  FormLabel,
  Grid,
  styled,
  TextField,
  Typography,
  TypographyProps
} from '@mui/material';
import Upload from 'components/Upload';
import React from 'react';
import Wrapper from '../Wrapper';

const StyledTypo1 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '17px',
  fontWeight: '400',
  fontFamily: 'Inter',
  color: theme.palette.common.black
}));
function Pdf({ handleClose, activeChapterIndex, chapters }: any) {
  return (
    <Wrapper handleClose={handleClose}>
      <Card>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <FormLabel>
              <StyledTypo1>Title</StyledTypo1>
            </FormLabel>
            <TextField fullWidth />
          </Grid>

          <Grid item xs={12}>
            <Upload
              type="pdf"
              infoText="You can upload files with the extension: pdf
There is a file size limit of 25mb"
            />
          </Grid>
        </Grid>
      </Card>
    </Wrapper>
  );
}

export default Pdf;
