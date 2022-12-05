import styled from '@emotion/styled';
import {
  Box,
  Button,
  Divider,
  Typography,
  TypographyProps
} from '@mui/material';
import Link from 'next/link';
import React, { useState } from 'react';

const StyledTypo = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '24px',
  lineHeight: '29px',
  fontWeight: '500',
  fontFamily: 'Inter'
}));
const StyledScore = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '40px',
  lineHeight: '48px',
  fontWeight: '600',
  fontFamily: 'Inter'
}));

const StyledTypo1 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '16px',
  lineHeight: '19px',
  fontWeight: '400',
  fontFamily: 'Inter'
}));
function QuizResult({ quiz, resetQuiz }: any) {
  const [rightAnswer, setRightAnswer] = useState(0);
  React.useEffect(() => {
    if (quiz) {
      calculateTotalRight();
    }
  }, [quiz]);

  const calculateTotalRight = () => {
    let right = 0;
    quiz?.questions.forEach((question: any) => {
      const isWrong = question?.userAnswer.find(
        (answer: any) => !answer?.isCorrect
      );
      if (isWrong) {
        return;
      } else {
        right = right + 1;
      }
    });
    setRightAnswer(right);
  };
  const calculatePercentage = () => {
    return Math.ceil((rightAnswer / quiz?.questions.length) * 100);
  };
  return (
    <Box>
      <Box
        display={'flex'}
        textAlign="center"
        flexDirection="column"
        justifyContent={'center'}
        gap={'20px'}
        mt={'60px'}
      >
        <StyledTypo>{`You completed ${quiz?.title ?? ''}
Your score
`}</StyledTypo>
        <StyledScore color={'primary'}>{calculatePercentage()}%</StyledScore>
        <Link href={'/'} passHref>
          <Button
            sx={{ maxWidth: '145px', margin: '0 auto' }}
            variant="contained"
          >
            Go to course
          </Button>
        </Link>
        <Button
          onClick={resetQuiz}
          sx={{ maxWidth: '145px', margin: '0 auto' }}
          variant="text"
        >
          RETAKE QUIZ
        </Button>
      </Box>
      <Box mt={'90px'}>
        <StyledTypo1>
          You answered {rightAnswer} out of {quiz?.questions.length} questions
          correctly
        </StyledTypo1>
        {quiz?.questions &&
          quiz?.questions.map((question: any, index: number) => (
            <Box
              key={question?.id}
              p={'35px 40px'}
              sx={{
                background: '#F2F2F2',
                borderRadius: '5px',
                marginTop: '26px'
              }}
            >
              <StyledTypo1>
                <span>{index + 1}.</span>
                {question?.question}
              </StyledTypo1>
              <Divider sx={{ paddingTop: '26px' }} />
              {question?.userAnswer &&
                question?.userAnswer.map((answer: any, index: any) => (
                  <StyledTypo1
                    key={answer?.answerId + index}
                    sx={{ paddingTop: '26px' }}
                    color={answer?.isCorrect ? 'primary' : 'black'}
                  >
                    {answer?.text ?? ''}
                  </StyledTypo1>
                ))}
            </Box>
          ))}
      </Box>
    </Box>
  );
}

export default QuizResult;
