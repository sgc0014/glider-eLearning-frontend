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
  TypographyProps,
  IconButton
} from '@mui/material';
import Upload from 'components/Upload';
import { Field } from 'formik';
import { TextField } from 'formik-mui';
import React, { useState } from 'react';
import Wrapper from '../Wrapper';

import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Close from '@mui/icons-material/Close';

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
  const handleUpload = (multipleUrl: any) => {
    let newUrl = multipleUrl.map((obj: any) => {
      return {
        filename: obj?.fileName,
        filePath: obj?.key,
        url: obj?.preview
      };
    });

    setFieldValue(
      `lessons.${activeLesson}.video.attachment`,
      values.lessons[activeLesson].video?.attachment
        ? JSON.stringify([
            ...JSON.parse(values.lessons[activeLesson].video?.attachment),
            ...newUrl
          ])
        : JSON.stringify([...newUrl])
    );
  };

  let parsedAttachment =
    values.lessons[activeLesson]?.video?.attachment &&
    typeof values.lessons[activeLesson]?.video?.attachment === 'string'
      ? JSON.parse(values.lessons[activeLesson]?.video?.attachment)
      : values.lessons[activeLesson]?.video?.attachment;

  const handledelPdf = (index: any) => {
    parsedAttachment.splice(index, 1);
    setFieldValue(
      `lessons.${activeLesson}.video.attachment`,
      JSON.stringify(parsedAttachment)
    );
  };
  console.log('parsedAttachment', parsedAttachment);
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
                {parsedAttachment &&
                  !!parsedAttachment.length &&
                  parsedAttachment.map((attachment: any, index: any) => (
                    <Grid key={attachment?.url} container item xs={12}>
                      <Grid key={attachment?.url} item xs={6}>
                        <Link href={attachment?.url ?? '/'} passHref>
                          <a target="_blank" rel="noopener noreferrer">
                            <Button>
                              {attachment.filename ?? 'Download PDF'}
                            </Button>
                          </a>
                        </Link>
                      </Grid>
                      <Grid key={attachment?.url} item xs={6}>
                        <IconButton onClick={() => handledelPdf(index)}>
                          <Close />
                        </IconButton>
                      </Grid>
                    </Grid>
                  ))}
                <Upload
                  type="pdf"
                  infoText="You can upload files with the extension: pdf"
                  quickInfo=""
                  fileType="application/pdf"
                  onComplete={handleUpload}
                  multiple={true}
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
