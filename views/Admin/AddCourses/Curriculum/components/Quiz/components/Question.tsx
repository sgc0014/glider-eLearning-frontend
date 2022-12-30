import {
  Button,
  Card,
  Checkbox,
  FormControlLabel,
  FormGroup,
  FormLabel,
  Grid,
  IconButton,
  MenuItem,
  Typography,
  TypographyProps,
  styled
} from '@mui/material';
import { Box } from '@mui/system';
import { QuestionType } from 'constant';
import { Field, FieldArray, FieldArrayRenderProps } from 'formik';
import { Select, TextField } from 'formik-mui';
import React, { Fragment, useEffect } from 'react';
import DeleteIcon from '@mui/icons-material/Delete';

const StyledTitle = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '18px',
  lineHeight: '17px',
  fontWeight: '400',
  fontFamily: 'Inter',
  color: theme.palette.common.black,
  padding: '10px 0'
}));
const StyledTypo1 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '17px',
  fontWeight: '400',
  fontFamily: 'Inter',
  color: theme.palette.common.black
}));
const Question = ({
  values,
  question,
  activeLesson,
  activeQuestion,
  setFieldValue,
  deleteQuestion
}: {
  values: any;
  question: any;
  activeLesson: any;
  activeQuestion: any;
  setFieldValue: any;
  deleteQuestion: any;
}) => {
  let formQuestion =
    values.lessons[activeLesson].quiz.questions[activeQuestion];

  const handleAddAnswer = (helper: FieldArrayRenderProps) => {
    helper.push({
      text: '',
      questionId: question?.id,
      isCorrect: false
    });
  };

  return (
    <Card sx={{ marginTop: '20px' }}>
      <Grid container spacing={2}>
        <Grid item xs={6}>
          <StyledTitle>Question {activeQuestion + 1}</StyledTitle>
        </Grid>
        <Grid item xs={6}>
          <Box display={'flex'} justifyContent={'end'}>
            <IconButton
              onClick={() => {
                deleteQuestion(activeQuestion);
              }}
            >
              <DeleteIcon />
            </IconButton>
          </Box>
        </Grid>
        <Grid item xs={12}>
          <WrappedField
            component={Select}
            id="type"
            name={`lessons.${activeLesson}.quiz.questions.${activeQuestion}.type`}
            label="Answer Type"
            setFieldValue={setFieldValue}
            fullWidth
            formikValue={
              values.lessons[activeLesson].quiz.questions[activeQuestion].type
            }
          >
            <MenuItem value={QuestionType.SINGLE}>Single</MenuItem>
            <MenuItem value={QuestionType.MULTIPLE}>Multiple</MenuItem>
          </WrappedField>
        </Grid>
        <Grid item xs={12}>
          <FormLabel>
            <StyledTypo1>Question </StyledTypo1>
          </FormLabel>
          <WrappedField
            component={TextField}
            name={`lessons.${activeLesson}.quiz.questions.${activeQuestion}.question`}
            fullWidth
            placeholder="What is your question?"
            multiline
            minRows={4}
            setFieldValue={setFieldValue}
            formikValue={
              values.lessons[activeLesson].quiz.questions[activeQuestion]
                .question
            }
          />
        </Grid>
        <Grid container item xs={12}>
          <FieldArray
            name={`lessons.${activeLesson}.quiz.questions.${activeQuestion}.answers`}
            render={(arrayHelpers) => (
              <Fragment>
                {values.lessons[activeLesson].quiz.questions[
                  activeQuestion
                ].answers.map((answer: any, index: any) => (
                  <Answer
                    key={'answer' + index}
                    activeLesson={activeLesson}
                    activeQuestion={activeQuestion}
                    activeAnswer={index}
                    values={values}
                    setFieldValue={setFieldValue}
                    questionTypeChange={
                      values.lessons[activeLesson].quiz.questions[
                        activeQuestion
                      ].type
                    }
                    arrayHelpers={arrayHelpers}
                  />
                ))}
                <Button
                  onClick={() => handleAddAnswer(arrayHelpers)}
                  variant="contained"
                >
                  Add Choice
                </Button>
              </Fragment>
            )}
          />
        </Grid>
        <Grid item xs={12}>
          <FormLabel>
            <StyledTypo1>Explanation </StyledTypo1>
          </FormLabel>
          <WrappedField
            component={TextField}
            name={`lessons.${activeLesson}.quiz.questions.${activeQuestion}.explanation`}
            fullWidth
            placeholder="Type Something"
            multiline
            minRows={4}
            setFieldValue={setFieldValue}
            formikValue={
              values.lessons[activeLesson].quiz.questions[activeQuestion]
                .explanation
            }
          />
        </Grid>
      </Grid>
    </Card>
  );
};

export const Answer = ({
  activeLesson,
  activeQuestion,
  activeAnswer,
  values,
  setFieldValue,
  questionTypeChange,
  arrayHelpers
}: any) => {
  let formAnswer =
    values.lessons[activeLesson].quiz.questions[activeQuestion].answers[
      activeAnswer
    ].isCorrect;
  let formQuestion =
    values.lessons[activeLesson].quiz.questions[activeQuestion];

  // useEffect(() => {
  //   setFieldValue(
  //     `lessons.${activeLesson}.quiz.questions.${activeQuestion}.answers.${activeAnswer}.isCorrect`,
  //     false
  //   );
  // }, [questionTypeChange]);

  const handleDeleteChoice = (helper: FieldArrayRenderProps, index: any) => {
    helper.remove(index);
  };

  return (
    <Grid container alignItems={'center'}>
      <Grid item xs={6}>
        <FormLabel>
          <StyledTypo1>
           Answer {String.fromCharCode(activeAnswer + 1 + 64)}
          </StyledTypo1>
        </FormLabel>
      </Grid>
      <Grid item xs={6}>
        <Box display={'flex'} justifyContent={'end'}>
          <IconButton
            onClick={() => {
              handleDeleteChoice(arrayHelpers, activeAnswer);
            }}
          >
            <DeleteIcon />
          </IconButton>
        </Box>
      </Grid>
      <Grid item xs={12}>
        <WrappedField
          component={TextField}
          name={`lessons.${activeLesson}.quiz.questions.${activeQuestion}.answers.${activeAnswer}.text`}
          fullWidth
          placeholder="Answer"
          multiline
          minRows={4}
          setFieldValue={setFieldValue}
          formikValue={
            values.lessons[activeLesson].quiz.questions[activeQuestion].answers[
              activeAnswer
            ]?.text
          }
        />
      </Grid>
      <Grid item xs={12}>
        <FormGroup>
          <FormControlLabel
            control={
              <Checkbox
                checked={formAnswer}
                onChange={(e) => {
                  const { checked } = e.target;

                  if (formQuestion.type === QuestionType.SINGLE) {
                    let answerExists = formQuestion.answers.findIndex(
                      (el: any) => el.isCorrect
                    );
                    if (answerExists !== -1) {
                      if (activeAnswer === answerExists) {
                        setFieldValue(
                          `lessons.${activeLesson}.quiz.questions.${activeQuestion}.answers.${activeAnswer}.isCorrect`,
                          checked
                        );
                      }
                    } else {
                      setFieldValue(
                        `lessons.${activeLesson}.quiz.questions.${activeQuestion}.answers.${activeAnswer}.isCorrect`,
                        checked
                      );
                    }
                  } else {
                    setFieldValue(
                      `lessons.${activeLesson}.quiz.questions.${activeQuestion}.answers.${activeAnswer}.isCorrect`,
                      checked
                    );
                  }
                }}
              />
            }
            label="This is the correct answer"
          />
          {/* <Field
            component={CheckboxWithLabel}
            type="checkbox"
            name={`lessons.${activeLesson}.quiz.questions.${activeQuestion}.answers.${activeAnswer}.isCorrect`}
            Label={{ label: 'This is the correct answer' }}
          /> */}
        </FormGroup>
      </Grid>
    </Grid>
  );
};

const WrappedField = (props: any) => {
  const { id, name, formikValue } = props;
  const [value, setValue] = React.useState('');
  useEffect(() => {
    if (formikValue) {
      setValue(formikValue);
    }
  }, [formikValue]);
  return (
    <Field
      id={id}
      name={name}
      value={value}
      onChange={(event: any) => {
        setValue(event.target.value);
      }}
      onBlur={() => {
        props.setFieldValue(name, value);
      }}
      {...props}
      style={{ minWidth: '200px' }}
    />
  );
};

export default Question;
