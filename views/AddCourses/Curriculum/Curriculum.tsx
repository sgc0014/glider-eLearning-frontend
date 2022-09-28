import {
  Box,
  Button,
  Card,
  Grid,
  styled,
  Typography,
  TypographyProps
} from '@mui/material';
import React from 'react';
import AddIcon from '@mui/icons-material/Add';
import Image from 'next/image';
import { Formik, Form, Field } from 'formik';
import Video from './components/Video';
import Pdf from './components/Pdf';

const StyledTypo = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '17px',
  fontWeight: '600',
  fontFamily: 'Inter'
}));
const StyledTypo1 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '17px',
  fontWeight: '400',
  fontFamily: 'Inter',
  color: theme.palette.common.black,
  textTransform: 'capitalize'
}));
function Curriculum() {
  return (
    <Formik
      initialValues={{
        lessons: [
          {
            type: ''
          }
        ]
      }}
      onSubmit={(values, { setSubmitting }) => {}}
    >
      <Box display={'flex'}>
        <Box
          minHeight={'487px'}
          borderRight={'1px solid #E0E0E0'}
          flex={0.4}
          display={'flex'}
          flexDirection={'column'}
          justifyContent={'space-between'}
        >
          <Box p={'25px 50px 20px 20px'}>
            <Card
              elevation={0}
              sx={{
                borderRadius: '10px',
                height: '132px',
                padding: '23px'
              }}
            >
              <Box
                width={'100%'}
                height="100%"
                display={'flex'}
                flexDirection={'column'}
                justifyContent={'space-between'}
              >
                <Box
                  display={'flex'}
                  alignItems={'center'}
                  justifyContent={'space-between'}
                >
                  <Typography>Draft</Typography>
                  <Typography>Chapter 1</Typography>
                </Box>
                <Box>
                  <Button
                    startIcon={<AddIcon />}
                    sx={{ borderRadius: '0', width: '166px' }}
                    variant={'contained'}
                  >
                    ADD LESSON
                  </Button>
                </Box>
              </Box>
            </Card>
          </Box>

          <Box
            display={'flex'}
            justifyContent={'center'}
            p={'18px 0'}
            borderTop={'1px solid #E0E0E0'}
          >
            <Button
              sx={{ width: '313px', margin: '0 auto' }}
              variant={'contained'}
            >
              ADD LESSON
            </Button>
          </Box>
        </Box>
        <Box flex={0.6} p={'20px 36px'}>
          <Pdf />
        </Box>
        {/* <Box flex={0.6} p={'20px 36px'}>
          <Box
            display={'flex'}
            justifyContent={'space-between'}
            alignItems={'center'}
            mb={'45px'}
          >
            <StyledTypo1>Lessons</StyledTypo1>
            <Button sx={{ background: '#fff' }}>
              <StyledTypo1>Lessons</StyledTypo1>
            </Button>
          </Box>
          <Box mb={'45px'}>
            <StyledTypo1>Deliver learning content</StyledTypo1>
          </Box>
          <Grid container spacing={1}>
            <Grid item xs={6}>
              <ActionCard
                title={'Video'}
                info={'Easily upload and display your video content in Glider'}
                Img={
                  <Image
                    src={'/images/video.svg'}
                    width={'35px'}
                    height={'20px'}
                    alt={'video'}
                  />
                }
              />
            </Grid>
            <Grid item xs={6}>
              <ActionCard
                title={'Pdf'}
                info={'Easily upload and display your video content in Glider'}
                Img={
                  <Image
                    src={'/images/pdf.svg'}
                    width={'30px'}
                    height={'35px'}
                    alt={'video'}
                  />
                }
              />
            </Grid>
            <Grid item xs={6}>
              <ActionCard
                title={'Quiz'}
                info={'Easily upload and display your video content in Glider'}
                Img={
                  <Image
                    src={'/images/quiz.svg'}
                    width={'32px'}
                    height={'32px'}
                    alt={'video'}
                  />
                }
              />
            </Grid>
          </Grid>
        </Box> */}
      </Box>
    </Formik>
  );
}
export const ActionCard = ({ title, info, Img }: any) => {
  return (
    <Box display={'flex'} alignItems={'center'} gap={'18px'}>
      <Box
        sx={{
          background: '#fff',
          borderRadius: '10px',
          padding: '20px'
        }}
      >
        {Img}
      </Box>
      <Box display={'flex'} gap={'4px'} flexDirection={'column'}>
        <StyledTypo color={'primary'}>{title}</StyledTypo>
        <StyledTypo1>{info}</StyledTypo1>
      </Box>
    </Box>
  );
};
export const EmptyCard = () => {
  return (
    <Box margin={'0 auto'} textAlign={'center'}>
      <Image width={'84px'} height={'68px'} src={'/images/create.svg'} />
      <Box p={'15px 0'}>
        <StyledTypo>Let&apos;s build your course</StyledTypo>
      </Box>
      <StyledTypo1>
        The ‘Curriculum’ tab is where you&apos;ll determine the layout of your
        course, add your content, and include quizzes, surveys, discussions, and
        more! Click the &apos;Add Chapter&apos; button on the left to get
        started.
      </StyledTypo1>
    </Box>
  );
};
export default Curriculum;
