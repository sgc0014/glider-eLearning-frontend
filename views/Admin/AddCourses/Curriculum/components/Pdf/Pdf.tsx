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
import { isArray } from 'lodash';
import Link from 'next/link';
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
  handleDelete,
  setFieldValue
}: any) {
  const handleUpload = ({ preview, key, fileName }: any) => {
    console.log({ preview, key });
    setFieldValue(
      `lessons.${activeLesson}.pdf.attachment`,
      JSON.stringify([
        {
          filename: fileName ?? 'name',
          filePath: key
        }
      ])
    );
    // setFieldValue(`lessons.${activeLesson}.pdf.attachment`, key);
    setFieldValue(`lessons.${activeLesson}.pdf.preview`, preview);
    // setFieldValue(`lessons.${activeLesson}.pdf.fileName`, fileName ?? 'name');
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
              name={`lessons.${activeLesson}.pdf.attachment`}
              fullWidth
              placeholder="Select a video file "
            />
          </Grid> */}
          {values.lessons[activeLesson]?.pdf?.attachment && (
            <Grid item xs={12}>
              <Link
                href={
                  isArray(values.lessons[activeLesson]?.pdf?.attachment)
                    ? values.lessons[activeLesson]?.pdf?.attachment[0]
                    : values.lessons[activeLesson]?.video?.attachment.includes(
                        'https'
                      )
                    ? values.lessons[activeLesson]?.pdf?.attachment
                    : process.env.IMAGE_URL +
                      values.lessons[activeLesson]?.pdf?.attachment
                }
                passHref
              >
                <a target="_blank" rel="noopener noreferrer">
                  <Button>
                    {values.lessons[activeLesson]?.pdf?.fileName ??
                      values.lessons[activeLesson]?.pdf?.attachment}
                  </Button>
                </a>
              </Link>
            </Grid>
          )}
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
