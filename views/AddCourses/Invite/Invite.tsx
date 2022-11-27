import {
  BoxProps,
  Button,
  Card,
  FormControlLabel,
  Grid,
  IconButton,
  Radio,
  RadioGroup,
  styled,
  Typography,
  TypographyProps
} from '@mui/material';
import { Box } from '@mui/system';
import { useMutation } from '@tanstack/react-query';
import { updateCourse } from 'api/api';
import { ChapterStatus } from 'constant';
import { useStoreActions, useStoreState } from 'easy-peasy';
import { Field, FieldArray, Form, Formik } from 'formik';
import { TextField } from 'formik-mui';
import { ChangeEvent, useEffect, useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import * as Yup from 'yup';

const StyledTypo = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '20px',
  lineHeight: '24.2px',
  fontWeight: '400',
  fontFamily: 'Inter',
  color: theme.palette.common.black
}));

const StyledTypo2 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '16.94px',
  fontWeight: '300',
  fontFamily: 'Inter',
  color: theme.palette.common.black,
  textTransform: 'capitalize'
}));
function Invite() {
  return (
    <Formik
      initialValues={{ emailList: [''] }}
      onSubmit={(values) => {}}
      validationSchema={Yup.object({
        emailList: Yup.array().of(
          Yup.string().email('Email not valid').required('Email is required')
        )
      })}
      render={({ values }) => (
        <Form>
          <FieldArray
            name="emailList"
            render={(arrayHelpers) => (
              <Box
                maxWidth={'817px'}
                padding={'20px 0'}
                borderRadius={'10px'}
                pt={'20px'}
                margin={'0 auto'}
              >
                <Box
                  display={'flex'}
                  alignItems={'center'}
                  justifyContent={'space-between'}
                  margin={'25px 0'}
                >
                  <StyledTypo>Invite</StyledTypo>
                  <Button
                    variant={'contained'}
                    color={'primary'}
                    type={'submit'}
                  >
                    SEND INVITE
                  </Button>
                </Box>
                <Card>
                  <Box
                    display={'flex'}
                    alignItems={'center'}
                    flexDirection={'column'}
                    justifyContent={'center'}
                    width={'100%'}
                    gap={'30px'}
                  >
                    {values.emailList &&
                      values.emailList.length > 0 &&
                      values.emailList.map((email, index) => (
                        <Box
                          key={email + index}
                          display={'flex'}
                          alignItems={'center'}
                          justifyContent={'center'}
                          width={'90%'}
                        >
                          <Box flex={1}>
                            <Field
                              component={TextField}
                              name={`emailList.${index}`}
                              placeholder="Enter E-mail address"
                              fullWidth
                            />
                          </Box>
                          {values.emailList.length === index + 1 && (
                            <IconButton
                              onClick={() => arrayHelpers.insert(index + 1, '')}
                            >
                              <AddIcon />
                            </IconButton>
                          )}
                          {values.emailList.length !== 1 && (
                            <IconButton
                              onClick={() => arrayHelpers.remove(index)}
                            >
                              <RemoveIcon />
                            </IconButton>
                          )}
                        </Box>
                      ))}
                  </Box>
                </Card>
              </Box>
            )}
          />
        </Form>
      )}
    />
  );
}

export default Invite;
