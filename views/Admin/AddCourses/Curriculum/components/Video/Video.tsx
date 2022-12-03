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
  handleDelete,
  activeChapterIndex,
  chapters,
  values,
  submitForm,
  activeLesson
}: {
  handleDelete: any;
  activeChapterIndex: any;
  chapters: any;
  values: any;
  submitForm: any;
  activeLesson: any;
}) {
  return (
    <Wrapper
      submitForm={submitForm}
      values={values}
      handleDelete={() => handleDelete(values.lessons[activeLesson])}
      title={values.lessons[activeLesson].video.title ?? 'New lesson'}
    >
      <Card>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <FormLabel>
              <StyledTypo1>Title</StyledTypo1>
            </FormLabel>
            <Field
              component={TextField}
              name={`lessons.${activeLesson}.video.title`}
              fullWidth
              placeholder="Select a video file "
            />
          </Grid>
          <Grid item xs={12}>
            <FormLabel>
              <StyledTypo1>URL</StyledTypo1>
            </FormLabel>
            <Field
              component={TextField}
              name={`lessons.${activeLesson}.video.videoUrl`}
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
              name={`lessons.${activeLesson}.videoUrl`}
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
