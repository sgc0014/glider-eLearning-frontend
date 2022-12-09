import {
  BoxProps,
  Button,
  Card,
  FormControlLabel,
  Grid,
  Radio,
  RadioGroup,
  styled,
  Typography,
  TypographyProps
} from '@mui/material';
import { Box } from '@mui/system';
import { useMutation } from '@tanstack/react-query';
import { updateCourse } from 'api/api';
import { CourseStatus } from 'constant';
import { useStoreActions, useStoreState } from 'easy-peasy';
import { ChangeEvent, useEffect, useState } from 'react';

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
function Publish() {
  const [status, setStatus] = useState<string>(CourseStatus.DRAFT);
  const { chapters, course } = useStoreState(
    (state: any) => state.adminCourses
  );

  useEffect(() => {
    if (course) {
      setStatus(course.status);
    }
  }, [course]);

  const { courseUpdateSuccess } = useStoreActions(
    (actions: any) => actions.adminCourses
  );
  const { openAlert } = useStoreActions((actions: any) => actions.alert);

  const mutation: any = useMutation({
    mutationFn: (params) => {
      return updateCourse(params);
    }
  });
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setStatus(e.target.value);
  };
  const handleSubmit = () => {
    mutation.mutate(
      {
        id: course?.id,
        status
      },
      {
        onSuccess: (params: any) => {
          courseUpdateSuccess(params);
          openAlert({
            severity: 'success',
            message: 'Lesson updated.'
          });
        }
      }
    );
  };
  return (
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
        <StyledTypo>Publish</StyledTypo>
        <Button
          onClick={() => handleSubmit()}
          variant={'contained'}
          color={'primary'}
        >
          Save
        </Button>
      </Box>
      <Card>
        <Grid container spacing={4}>
          <Grid container item xs={12}>
            <StyledTypo>Course publish status</StyledTypo>
          </Grid>
        </Grid>
        <RadioGroup
          sx={{ marginTop: '30px', paddingLeft: '10px' }}
          defaultValue={status}
          name="radio-buttons-group"
          value={status}
          onChange={handleChange}
        >
          <FormControlLabel
            value={CourseStatus.DRAFT}
            control={<Radio />}
            label={<StyledTypo>Draft</StyledTypo>}
          />
          <Box pt={'10px'} pb={'20px'} paddingLeft="30px">
            <StyledTypo2>
              Students cannot purchase or enroll in this course. For students
              that are already enrolled, this course will not appear on their
              Student Dashboard.
            </StyledTypo2>
          </Box>
          <FormControlLabel
            value={CourseStatus.PUBLISHED}
            control={<Radio />}
            label={<StyledTypo>Published</StyledTypo>}
          />
          <Box pt={'10px'} paddingLeft="30px">
            <StyledTypo2>
              Students cannot purchase or enroll in this course. For students
              that are already enrolled, this course will not appear on their
              Student Dashboard.
            </StyledTypo2>
          </Box>
        </RadioGroup>
      </Card>
    </Box>
  );
}

export default Publish;
