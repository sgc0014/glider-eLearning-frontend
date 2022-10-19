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
  TextField as MuiTextfield,
  Typography,
  TypographyProps
} from '@mui/material';
import Upload from 'components/Upload';
import { Field } from 'formik';
import { TextField } from 'formik-mui';
import React from 'react';
import Wrapper from '../Wrapper';

const StyledTypo1 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '17px',
  fontWeight: '400',
  fontFamily: 'Inter',
  color: theme.palette.common.black
}));
function Video({
  handleClose,
  activeChapterIndex,
  chapters,
  values
}: {
  handleClose: any;
  activeChapterIndex: any;
  chapters: any;
  values: any;
}) {
  return (
    <Wrapper handleClose={handleClose}>
      <Card>
        {console.log(values)}

        <Grid container spacing={2}>
          <Grid item xs={12}>
            <FormLabel>
              <StyledTypo1>Title</StyledTypo1>
            </FormLabel>
            <Field
              component={TextField}
              name={`lessons.${values.activeIndex}.title`}
              fullWidth
              placeholder="Select a video file "
            />
          </Grid>
          <Grid item xs={12}>
            <FormLabel>
              <StyledTypo1>Videos from your library</StyledTypo1>
            </FormLabel>
            <Field
              component={TextField}
              name={`lessons.${values.activeIndex}.videoUrl`}
              fullWidth
              placeholder="Select a video file "
            />
          </Grid>
          <Grid item xs={12}>
            <Upload type="video" />
          </Grid>
        </Grid>
      </Card>
    </Wrapper>
  );
}

export default Video;
