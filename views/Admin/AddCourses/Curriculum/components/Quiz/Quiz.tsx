import {
  Button,
  Card,
  FormLabel,
  Grid,
  Typography,
  TypographyProps,
  styled
} from '@mui/material';
import { QuestionType } from 'constant';
import { Field, FieldArray, FieldArrayRenderProps } from 'formik';
import { TextField } from 'formik-mui';
import { Fragment } from 'react';
import Wrapper from '../Wrapper';
import Question from './components/Question';

const StyledTypo1 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '17px',
  fontWeight: '400',
  fontFamily: 'Inter',
  color: theme.palette.common.black
}));

function Quiz({
  handleDelete,
  activeChapterIndex,
  chapters,
  values,
  submitForm,
  activeLesson,
  setFieldValue
}: {
  handleDelete: any;
  activeChapterIndex: any;
  chapters: any;
  values: any;
  submitForm: any;
  activeLesson: any;
  setFieldValue: any;
}) {
  const handleAddQuestion = (helper: FieldArrayRenderProps) => {
    helper.push({
      question: '',
      quizId: values.lessons[activeLesson].quiz.id,
      order: values.lessons[activeLesson].quiz.questions.length + 1,
      type: QuestionType.SINGLE,
      answers: [],
      explanation: ''
    });
  };
  const handleDeleteQuestion = (helper: FieldArrayRenderProps, index: any) => {
    helper.remove(index);
  };
  return (
    <Wrapper
      submitForm={submitForm}
      values={values}
      handleDelete={() => handleDelete(values.lessons[activeLesson])}
      title={values.lessons[activeLesson].quiz.title ?? 'New lesson'}
    >
      <Card>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <FormLabel>
              <StyledTypo1>Title</StyledTypo1>
            </FormLabel>
            <Field
              component={TextField}
              name={`lessons.${activeLesson}.quiz.title`}
              fullWidth
            />
          </Grid>
        </Grid>
      </Card>

      <FieldArray
        name={`lessons.${activeLesson}.quiz.questions`}
        render={(arrayHelpers) => (
          <Fragment>
            {values.lessons[activeLesson].quiz.questions &&
              values.lessons[activeLesson].quiz.questions.map(
                (question: any, index: number) => (
                  <Question
                    values={values}
                    key={'questioon' + index}
                    question={question}
                    activeLesson={activeLesson}
                    activeQuestion={index}
                    setFieldValue={setFieldValue}
                    deleteQuestion={(id: any) => {
                      handleDeleteQuestion(arrayHelpers, id);
                    }}
                  />
                )
              )}

            <Button
              onClick={() => handleAddQuestion(arrayHelpers)}
              variant="contained"
              sx={{ marginTop: '15px' }}
            >
              Add Question
            </Button>
          </Fragment>
        )}
      />
    </Wrapper>
  );
}

export default Quiz;
