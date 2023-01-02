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
import Link from 'next/link';
import React from 'react';

const StyledTypo1 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '17px',
  fontWeight: '400',
  fontFamily: 'Inter',
  color: theme.palette.common.black
}));
function CompanyProfile({ userProfile: { company } }: any) {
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
      initialValues={{
        name: company?.name ?? '',
        email: company?.email ?? '',
        description: company?.description ?? '',
        phonenumber: company?.phonenumber ?? '',
        address: company?.address ?? '',
        logoUrl: company?.logoUrl ?? null,
        faviconUrl: company?.faviconUrl ?? null,
        logoPreview: company?.logo?.url ?? '',
        favIcoPreview: company?.favicon?.url ?? '',
        privacy: company?.privacy ?? null,
        terms: company?.terms ?? null,
        privacyPreview: company?.privacyObj ?? '',
        termsPreview: company?.termsObj ?? ''
      }}
      onSubmit={(values, { setSubmitting, setFieldValue, resetForm }) => {
        updateProfile.mutate(
          {
            ...values,
            id: company?.id
          },
          {
            onSuccess: (data: any) => {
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
              <Grid xs={6} container item spacing={2}>
                <Grid item xs={12}>
                  <Box pb={'10px'}>
                    <FormLabel>
                      <StyledTypo1>Company Name</StyledTypo1>
                    </FormLabel>
                  </Box>
                  <Field
                    component={TextField}
                    fullWidth
                    name="name"
                    placeholder="Full name"
                  />
                </Grid>
                <Grid item xs={12}>
                  <Box pb={'10px'}>
                    <FormLabel>
                      <StyledTypo1>Phone Number</StyledTypo1>
                    </FormLabel>
                  </Box>
                  <Field
                    component={TextField}
                    fullWidth
                    name="phonenumber"
                    placeholder="Phone number"
                    type={'number'}
                  />
                </Grid>
              </Grid>
              <Grid xs={6} container item spacing={2}>
                <Grid item xs={12}>
                  <Box pb={'10px'}>
                    <FormLabel>
                      <StyledTypo1>Email</StyledTypo1>
                    </FormLabel>
                  </Box>
                  <Field
                    component={TextField}
                    fullWidth
                    name="email"
                    placeholder="email"
                  />
                </Grid>
                <Grid item xs={12}>
                  <Box>
                    <FormLabel>
                      <StyledTypo1>Address</StyledTypo1>
                    </FormLabel>
                  </Box>
                  <Field
                    component={TextField}
                    fullWidth
                    name="address"
                    placeholder="Address"
                  />
                </Grid>
              </Grid>
              <Grid xs={12} container item spacing={2}>
                <Grid item xs={6}>
                  <Box>
                    <FormLabel>
                      <StyledTypo1>Logo</StyledTypo1>
                    </FormLabel>
                  </Box>
                  <Upload
                    id={'logo'}
                    title={'Logo'}
                    imageView={true}
                    url={values?.logoPreview}
                    onComplete={({ preview, key }: any) => {
                      setFieldValue('logoUrl', key);
                      setFieldValue('logoPreview', key);
                    }}
                    infoText={''}
                    quickInfo={''}
                    minHeight={'145px'}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Box>
                    <FormLabel>
                      <StyledTypo1>Favicon</StyledTypo1>
                    </FormLabel>
                  </Box>
                  <Upload
                    id={'favicon'}
                    url={values?.favIcoPreview}
                    imageView={true}
                    title={'Fav Icon'}
                    onComplete={({ preview, key }: any) => {
                      setFieldValue('faviconUrl', key);
                      setFieldValue('favIcoPreview', key);
                    }}
                    infoText={''}
                    quickInfo={''}
                    minHeight={'145px'}
                  />
                </Grid>
              </Grid>
              <Grid xs={12} container item spacing={2}>
                <Grid item xs={6} container>
                  <Grid item xs={12}>
                    <Upload
                      id={'privacyPreview'}
                      title={'Privacy'}
                      fileType="application/pdf"
                      onComplete={({ preview, key, fileName }: any) => {
                        setFieldValue('privacy', key);
                        setFieldValue('privacyPreview', {
                          filename: fileName,
                          url: preview
                        });
                      }}
                      infoText={''}
                      quickInfo={''}
                      minHeight={'145px'}
                    />
                  </Grid>
                  {values.privacyPreview && (
                    <Grid item xs={12}>
                      <Link href={values.privacyPreview?.url} passHref>
                        <a target="_blank" rel="noopener noreferrer">
                          <Button>
                            {values.privacyPreview.filename ?? 'Download PDF'}
                          </Button>
                        </a>
                      </Link>
                    </Grid>
                  )}
                </Grid>
                <Grid item xs={6} container>
                  <Grid item xs={12}>
                    <Upload
                      id={'termsPreview'}
                      title={'Terms and condition'}
                      onComplete={({ preview, key, fileName }: any) => {
                        setFieldValue('terms', key);
                        setFieldValue('termsPreview', {
                          filename: fileName,
                          url: preview
                        });
                      }}
                      infoText={''}
                      quickInfo={''}
                      minHeight={'145px'}
                      fileType="application/pdf"
                    />
                  </Grid>
                  {values.termsPreview && (
                    <Grid item xs={12}>
                      <Link href={values.termsPreview?.url} passHref>
                        <a target="_blank" rel="noopener noreferrer">
                          <Button>
                            {values.termsPreview?.filename ?? 'Download PDF'}
                          </Button>
                        </a>
                      </Link>
                    </Grid>
                  )}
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

export default CompanyProfile;
