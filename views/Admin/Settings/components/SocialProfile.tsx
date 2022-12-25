import {
  Box,
  Button,
  FormLabel,
  Grid,
  Typography,
  TypographyProps,
  styled
} from '@mui/material';
import { useMutation } from '@tanstack/react-query';
import { updateCompany, updateMe } from 'api/api';
import Upload from 'components/Upload';
import { useStoreActions } from 'easy-peasy';
import { Field, Form, Formik } from 'formik';
import { TextField } from 'formik-mui';
import React from 'react';

const StyledTypo1 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '17px',
  fontWeight: '400',
  fontFamily: 'Inter',
  color: theme.palette.common.black
}));
function SocialProfile({ userProfile: { company } }: any) {
  const { openAlert } = useStoreActions((actions: any) => actions.alert);
  const { updateCompany: updateCompanyState } = useStoreActions(
    (actions: any) => actions.auth
  );
  const updateProfile: any = useMutation({
    mutationFn: (params) => {
      return updateCompany(params);
    }
  });

  return (
    <Formik
      enableReinitialize
      initialValues={{
        facebookUrl: company?.facebookUrl ?? '',
        twitterUrl: company?.twitterUrl ?? '',
        instagramUrl: company?.instagramUrl ?? '',
        youtubeUrl: company?.youtubeUrl ?? '',
        linkedinUrl: company?.linkedinUrl ?? '',
        privacy: company?.privacy ?? null,
        term: company?.term ?? null
      }}
      onSubmit={(values, { setSubmitting, setFieldValue, resetForm }) => {
        updateProfile.mutate(
          {
            ...values,
            id: company?.id
          },
          {
            onSuccess: (data: any) => {
              resetForm();
              console.log('data', data);
              updateCompanyState(data);

              openAlert({
                severity: 'success',
                message: 'Info updated'
              });
            }
          }
        );
        setSubmitting(false);
      }}
    >
      {({ values, setFieldValue, submitForm, errors }) => {
        return (
          <Form>
            <Grid spacing={2} container>
              <Grid xs={12} container item spacing={2}>
                <Grid item xs={12}>
                  <Box pb={'10px'}>
                    <FormLabel>
                      <StyledTypo1>Facebook</StyledTypo1>
                    </FormLabel>
                  </Box>
                  <Field
                    component={TextField}
                    fullWidth
                    name="facebookUrl"
                    placeholder="Enter your link here"
                  />
                </Grid>
                <Grid item xs={12}>
                  <Box pb={'10px'}>
                    <FormLabel>
                      <StyledTypo1>Twitter</StyledTypo1>
                    </FormLabel>
                  </Box>
                  <Field
                    component={TextField}
                    fullWidth
                    name="twitterUrl"
                    placeholder="Enter your link here"
                  />
                </Grid>
              </Grid>
              <Grid xs={12} container item spacing={2}>
                <Grid item xs={12}>
                  <Box pb={'10px'}>
                    <FormLabel>
                      <StyledTypo1>Instagram</StyledTypo1>
                    </FormLabel>
                  </Box>
                  <Field
                    component={TextField}
                    fullWidth
                    name="instagramUrl"
                    placeholder="Enter your link here"
                  />
                </Grid>
                <Grid item xs={12}>
                  <Box>
                    <FormLabel>
                      <StyledTypo1>Linkedin</StyledTypo1>
                    </FormLabel>
                  </Box>
                  <Field
                    component={TextField}
                    fullWidth
                    name="linkedinUrl"
                    placeholder="Enter your link here"
                  />
                </Grid>
                <Grid item xs={12}>
                  <Box>
                    <FormLabel>
                      <StyledTypo1>Youtube</StyledTypo1>
                    </FormLabel>
                  </Box>
                  <Field
                    component={TextField}
                    fullWidth
                    name="youtubeUrl"
                    placeholder="Enter your link here"
                  />
                </Grid>
              </Grid>

              <Grid xs={12} item>
                <Box>
                  <Button type="submit" variant="contained">
                    Save
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Form>
        );
      }}
    </Formik>
  );
}

export default SocialProfile;
