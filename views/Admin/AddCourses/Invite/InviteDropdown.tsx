import {
  styled,
  Typography,
  TextField,
  TypographyProps,
  Grid,
  Card,
  Button,
  Checkbox
} from '@mui/material';
import { Box } from '@mui/system';
import { useMutation, useQuery } from '@tanstack/react-query';
import { assignStudentToCourse, fetchStudentInCourse } from 'api/api';
import { UserRole } from 'constant';
import { useStoreActions, useStoreState } from 'easy-peasy';
import { Field, Form, Formik } from 'formik';
import { Autocomplete } from 'formik-mui';
import { difference, isEmpty } from 'lodash';
import { useRouter } from 'next/router';
import { useState } from 'react';
import * as Yup from 'yup';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';

const StyledTypo = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '20px',
  lineHeight: '24.2px',
  fontWeight: '400',
  fontFamily: 'Inter',
  color: theme.palette.common.black,
  paddingTop: '52px',
  paddingBottom: '18px'
}));

const StyledTypo2 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '16.94px',
  fontWeight: '300',
  fontFamily: 'Inter',
  color: theme.palette.common.black,
  textTransform: 'capitalize'
}));
function InviteDropdown() {
  const { students, selectedStudents } = useStoreState(
    (state: any) => state.users
  );
  const { openAlert } = useStoreActions((actions: any) => actions.alert);
  const { fetchSelectedStudentSuccess } = useStoreActions(
    (actions: any) => actions.users
  );
  const { courseUpdateSuccess } = useStoreActions(
    (state: any) => state.adminCourses
  );
  const router = useRouter();
  const { slug } = router.query;

  const mutation: any = useMutation({
    mutationFn: (params) => {
      return assignStudentToCourse(params);
    }
  });
  const { isLoading, isError, data, error } = useQuery({
    queryFn: () => {
      return fetchStudentInCourse({ courseId: slug, role: UserRole.MEMBER });
    },
    onSuccess: (data) => {
      console.log('data', data);
      fetchSelectedStudentSuccess(data);
    },
    enabled: isEmpty(selectedStudents)
  });

  const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
  const checkedIcon = <CheckBoxIcon fontSize="small" />;

  return (
    <Box
      maxWidth={'817px'}
      padding={'20px 0'}
      borderRadius={'10px'}
      pt={'20px'}
      margin={'0 auto'}
      minHeight={'90vh'}
    >
      <StyledTypo>Add Students to course</StyledTypo>

      <Formik
        enableReinitialize
        initialValues={{
          students:
            students?.filter((elem: any) =>
              selectedStudents.map((el: any) => el?.id).includes(elem?.id)
            ) ?? []
        }}
        onSubmit={(values, { setSubmitting }) => {
          mutation.mutate(
            {
              courseId: slug,
              users: values.students.map((el: any) => el?.id)
              // removeUsers: difference(
              //   studentList.map((el: any) => el?.id),
              //   values.students.map((el: any) => el?.id)
              // )
            },
            {
              onSuccess: (data: any) => {
                // courseUpdateSuccess(data);
                openAlert({
                  severity: 'success',
                  message: 'Students assigned successfully.'
                });
              }
            }
          );
          setSubmitting(false);
        }}
        // validationSchema={Yup.object({
        //   students: Yup.array().of(
        //     Yup.string().email('Email not valid').required('Email is required')
        //   )
        // })}
      >
        {({ values, touched, errors }) => (
          <Form>
            <Card>
              <Box
                justifyContent={'center'}
                textAlign={'center'}
                p={'10px 20px'}
                display={'flex'}
                gap={'97px'}
              >
                <Field
                  name="students"
                  component={Autocomplete}
                  options={students}
                  getOptionLabel={(option: any) => option?.name}
                  style={{ width: 500 }}
                  multiple
                  renderOption={(
                    props: any,
                    option: any,
                    { selected }: any
                  ) => (
                    <li {...props}>
                      <Checkbox
                        icon={icon}
                        checkedIcon={checkedIcon}
                        style={{ marginRight: 8 }}
                        checked={selected}
                      />
                      <Box display={'flex'} flexDirection="column">
                        <span style={{ fontWeight: 500 }}>{option.name}</span>
                        <Typography variant="body2" color="textSecondary">
                          {option?.email}
                        </Typography>
                      </Box>
                    </li>
                  )}
                  renderInput={(params: any) => (
                    <TextField
                      {...params}
                      // We have to manually set the corresponding fields on the input component
                      name="students"
                      error={touched['students'] && !!errors['students']}
                      helperText={errors['students']}
                      label="Search student by name"
                      variant="outlined"
                    />
                  )}
                />
                <Button type="submit" variant="contained">
                  SEND INVITE
                </Button>
              </Box>
            </Card>
          </Form>
        )}
      </Formik>
    </Box>
  );
}

export default InviteDropdown;
