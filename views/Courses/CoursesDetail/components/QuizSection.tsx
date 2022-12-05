import { Card, Typography, TypographyProps } from '@mui/material';
import { Box, styled } from '@mui/system';
import { Fragment } from 'react';

const StyledTypo = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '16px',
  lineHeight: '19px',
  fontWeight: '400',
  fontFamily: 'Inter'
}));
const StyledTypo1 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '16px',
  lineHeight: '19px',
  fontWeight: '400',
  marginBottom: '16px'
}));
const StyledTypo2 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '24px',
  lineHeight: '29px',
  fontWeight: '500',
  marginBottom: '12px'
}));
const StyledTypo3 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '16px',
  lineHeight: '19px',
  fontWeight: '400'
}));
const StyledTypo4 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '12px',
  lineHeight: '14px',
  fontWeight: '400'
}));
function QuizSection({ selectedLessons, setSelectedLessons }: any) {
  return (
    <Fragment>
      <Card>
        <Box>
          <StyledTypo>Quiz 1</StyledTypo>
        </Box>
        <Box
          display={'flex'}
          flexDirection={'column'}
          justifyContent={'center'}
        >
          <StyledTypo1>QUESTION 1 OF 2</StyledTypo1>
          <StyledTypo2>is this correct ?</StyledTypo2>
          <StyledTypo3>Choose ALL answers that apply.</StyledTypo3>
          <Box mt={'43px'}>
            <Box
              display={'flex'}
              alignItems={'center'}
              gap={'17px'}
              mb={'24px'}
            >
              <Box>
                <StyledTypo3>{String.fromCharCode(1 + 64)}</StyledTypo3>
              </Box>
              <Box>
                <StyledTypo4>This is not</StyledTypo4>
              </Box>
            </Box>
          </Box>
        </Box>
      </Card>
    </Fragment>
  );
}

export default QuizSection;
