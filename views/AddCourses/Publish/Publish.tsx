import {
  BoxProps,
  Button,
  Card,
  FormControlLabel,
  FormLabel,
  Grid,
  IconButton,
  Radio,
  RadioGroup,
  styled,
  TextField,
  Typography,
  TypographyProps
} from '@mui/material';
import { Box } from '@mui/system';
import Image from 'next/image';
import React from 'react';

const StyledTypo = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '20px',
  lineHeight: '24.2px',
  fontWeight: '400',
  fontFamily: 'Inter',
  color: theme.palette.common.black
}));
const StyledTypo1 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '17px',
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
const StyledTypo3 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '16.94px',
  fontWeight: '500',
  fontFamily: 'Inter',
  color: theme.palette.common.white,
  textTransform: 'capitalize'
}));
const StyledTypo4 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '16.94px',
  fontWeight: '600',
  fontFamily: 'Inter',
  textTransform: 'capitalize'
}));
const StyledTypo5 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '12px',
  lineHeight: '14.52px',
  fontWeight: '300',
  fontFamily: 'Inter',
  color: theme.palette.common.black,
  textTransform: 'capitalize',
  marginTop: '10px'
}));
const StyledBox = styled(Box)<BoxProps>(({ theme }) => ({
  background: theme.palette.primary.main
}));
function Publish() {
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
        <Button variant={'contained'} color={'primary'}>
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
          defaultValue="draft"
          name="radio-buttons-group"
        >
          <FormControlLabel
            value="draft"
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
            value="published"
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
