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
function Pdf({
  handleClose,
  activeChapterIndex,
  chapters,
  values,
  submitForm,
  activeLesson,
  handleDelete
}: any) {
  const handleUpload = (url: string) => {
    console.log(url);
  };
  return (
    <Wrapper
      submitForm={submitForm}
      values={values}
      handleClose={handleClose}
      activeLesson={activeLesson}
      handleDelete={() => handleDelete(values.lessons[activeLesson])}
      title={values.lessons[activeLesson]?.pdf?.title ?? 'New lesson'}
    >
      <Card>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <FormLabel>
              <StyledTypo1>Title</StyledTypo1>
            </FormLabel>
            <Field
              component={TextField}
              name={`lessons.${activeLesson}.pdf.title`}
              fullWidth
              placeholder="Select a video file "
            />
          </Grid>
          {/* <Grid item xs={12}>
            <FormLabel>
              <StyledTypo1>Url</StyledTypo1>
            </FormLabel>
            <Field
              component={TextField}
              name={`lessons.${activeLesson}.pdf.pdfUrl`}
              fullWidth
              placeholder="Select a video file "
            />
          </Grid> */}

          <Grid item xs={12}>
            <Upload
              type="pdf"
              infoText="You can upload files with the extension: pdf"
              quickInfo=""
              fileType="application/pdf"
              onComplete={handleUpload}
            />
          </Grid>
        </Grid>
      </Card>
    </Wrapper>
  );
}

export default Pdf;
