import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Card,
  Checkbox,
  Collapse,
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
import React, { useState } from 'react';
import Wrapper from '../Wrapper';

import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Link from 'next/link';
import { isArray } from 'lodash';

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
  activeLesson,
  setFieldValue
}: {
  handleDelete: any;
  activeChapterIndex: any;
  chapters: any;
  values: any;
  submitForm: any;
  activeLesson: any;
  setFieldValue: any;
}) {
  const handleUpload = ({ preview, key, fileName }: any) => {
    setFieldValue(
      `lessons.${activeLesson}.video.attachment`,
      JSON.stringify([
        {
          filename: fileName ?? 'name',
          filePath: key
        }
      ])
    );
    setFieldValue(`lessons.${activeLesson}.video.preview`, preview);
    setFieldValue(`lessons.${activeLesson}.video.fileName`, fileName ?? 'name');
  };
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
              placeholder="Enter URL"
            />
          </Grid>
          {/* <Grid item xs={12}>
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
          </Grid> */}
          <Grid item xs={12}>
            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel1a-content"
                id="panel1a-header"
                sx={{ background: '#EAEAEA' }}
              >
                <Typography>Add Download</Typography>
                <Typography sx={{ marginLeft: '15px' }}>
                  <i>optional</i>
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                {values.lessons[activeLesson]?.video?.attachment && (
                  <Grid item xs={12}>
                    <Link
                      href={
                        // process.env.IMAGE_URL +
                        isArray(values.lessons[activeLesson]?.video?.attachment)
                          ? values.lessons[activeLesson]?.video?.attachment[0]
                          : values.lessons[
                              activeLesson
                            ]?.video?.attachment.includes('https')
                          ? values.lessons[activeLesson]?.video?.attachment
                          : process.env.IMAGE_URL +
                            values.lessons[activeLesson]?.video?.attachment
                      }
                      passHref
                    >
                      <a target="_blank" rel="noopener noreferrer">
                        <Button>
                          {values.lessons[activeLesson]?.video?.fileName ??
                            values.lessons[activeLesson]?.video?.attachment}
                        </Button>
                      </a>
                    </Link>
                  </Grid>
                )}
                <Upload
                  type="pdf"
                  infoText="You can upload files with the extension: pdf"
                  quickInfo=""
                  fileType="application/pdf"
                  onComplete={handleUpload}
                />
              </AccordionDetails>
            </Accordion>
          </Grid>
        </Grid>
      </Card>
    </Wrapper>
  );
}

export default Video;
