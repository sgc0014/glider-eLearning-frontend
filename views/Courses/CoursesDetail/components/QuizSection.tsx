import {
  Button,
  Card,
  Container,
  Typography,
  TypographyProps
} from '@mui/material';
import { Box, styled } from '@mui/system';
import { useStoreState } from 'easy-peasy';
import { Fragment, useEffect, useState } from 'react';
import { QuestionType } from 'constant';
import QuizResult from './QuizResult';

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
  const { userProfile } = useStoreState((state: any) => state.auth);

  const [quiz, setQuiz] = useState(selectedLessons?.quiz);
  const [quizEnd, setQuizEnd] = useState(false);
  const [disablePrev, setDisablePrev] = useState(true);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  let currentQuestion =
    quiz?.questions && quiz?.questions[currentQuestionIndex];
  console.log('currentQuestion', currentQuestion, selectedLessons);

  useEffect(() => {
    if (selectedLessons) {
      setQuiz(selectedLessons?.quiz);
    }
  }, [selectedLessons]);
  useEffect(() => {
    const localQuiz = localStorage.getItem('localQuiz');
    const savedQuiz = localQuiz ? JSON.parse(localQuiz) : null;
    console.log('userProfile', userProfile);
    if (
      savedQuiz &&
      userProfile?.id === savedQuiz?.userId &&
      savedQuiz?.quiz?.id === selectedLessons?.quiz?.id
    ) {
      setQuiz(savedQuiz?.quiz);
    } else {
      selectedLessons?.quiz;
    }
  }, [userProfile]);

  const handleNextQuestion = () => {
    if (currentQuestionIndex + 1 !== quiz?.questions.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setDisablePrev(false);
    } else {
      setQuizEnd(true);
    }
  };
  const handlePrevQuestion = () => {
    if (currentQuestionIndex !== 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    } else {
      setDisablePrev(true);
    }
  };
  const handleAnswer = (answerObj: any) => {
    let oldQuiz = quiz;
    let question = oldQuiz?.questions[currentQuestionIndex];
    if (question?.type === QuestionType.MULTIPLE) {
      if (question?.userAnswer) {
        const alreadyAnswered = question?.userAnswer.findIndex(
          (ans: any) => ans?.id === answerObj?.id
        );

        if (alreadyAnswered !== -1) {
          question.userAnswer = question?.userAnswer.filter(
            (ans: any) => ans?.id !== answerObj?.id
          );
        } else {
          question?.userAnswer.push(answerObj);
        }
      } else {
        question.userAnswer = [answerObj];
      }
    } else {
      if (question?.userAnswer) {
        const alreadyAnswered = question?.userAnswer.findIndex(
          (ans: any) => ans?.id === answerObj?.id
        );

        if (alreadyAnswered !== -1) {
          question?.userAnswer.filter((id: any) => id !== answerObj?.id);
        } else {
          question['userAnswer'] = [answerObj];
        }
      } else {
        question['userAnswer'] = [answerObj];
      }
    }
    oldQuiz.questions[currentQuestionIndex] = question;
    localStorage.setItem(
      'localQuiz',
      JSON.stringify({
        userId: userProfile?.id,
        quiz: oldQuiz
      })
    );
    setQuiz({ ...oldQuiz });
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    let oldQuiz = quiz;
    let newQuestions = oldQuiz?.questions.map((item: any) => {
      delete item?.userAnswer;
      return item;
    });
    oldQuiz['questions'] = newQuestions;
    setQuiz(oldQuiz);
    setQuizEnd(false);
    localStorage.removeItem('localQuiz');
  };
  return (
    <Fragment>
      <Card>
        <Box p={'15px 0'} borderBottom={'1px solid #E0E0E0'}>
          <StyledTypo>{quiz?.title}</StyledTypo>
        </Box>
        {!quizEnd ? (
          <Container>
            {selectedLessons?.quiz && currentQuestion && (
              <Box
                display={'flex'}
                flexDirection={'column'}
                justifyContent={'center'}
                p={'20px 0'}
              >
                <StyledTypo1>
                  QUESTION {currentQuestionIndex + 1} OF{' '}
                  {quiz?.questions?.length ?? 0}
                </StyledTypo1>
                <StyledTypo2>{currentQuestion?.question ?? ''}</StyledTypo2>
                <StyledTypo3>Choose ALL answers that apply.</StyledTypo3>
                <Box mt={'43px'}>
                  {currentQuestion?.answers &&
                    currentQuestion?.answers.map((answer: any, index: any) => (
                      <Box
                        display={'flex'}
                        alignItems={'center'}
                        gap={'17px'}
                        mb={'24px'}
                        border={
                          currentQuestion?.userAnswer
                            ?.map((el: any) => el.id)
                            .includes(answer?.id)
                            ? '2px solid #006453'
                            : '1px solid #BDBDBD'
                        }
                        key={answer?.id + index}
                        onClick={() => handleAnswer(answer)}
                      >
                        <Box p={'15px'} sx={{ background: '#D9D9D9' }}>
                          <StyledTypo3>
                            {String.fromCharCode(index + 1 + 64)}
                          </StyledTypo3>
                        </Box>
                        <Box>
                          <StyledTypo4>{answer?.text}</StyledTypo4>
                        </Box>
                      </Box>
                    ))}
                </Box>
              </Box>
            )}
            <Box display={'flex'} gap={'40px'} justifyContent={'flex-end'}>
              {!disablePrev && currentQuestionIndex !== 0 && (
                <Button onClick={handlePrevQuestion} variant="contained">
                  Prev
                </Button>
              )}

              {currentQuestion?.userAnswer &&
                currentQuestionIndex !== quiz?.questions?.length && (
                  <Button onClick={handleNextQuestion} variant="contained">
                    {currentQuestionIndex + 1 === quiz?.questions?.length
                      ? 'Submit'
                      : 'Next'}
                  </Button>
                )}
            </Box>
          </Container>
        ) : (
          <Container>
            <QuizResult quiz={quiz} resetQuiz={resetQuiz} />
          </Container>
        )}
      </Card>
    </Fragment>
  );
}

export default QuizSection;
