import { Box, styled, Typography, TypographyProps } from '@mui/material';
import { isEmpty } from 'lodash';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const StyledTypo1 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '16px',
  lineHeight: '19.36px',
  fontWeight: '400',
  color: theme.palette.common.black
}));
const StyledTypo2 = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '12px',
  lineHeight: '14.52px',
  fontWeight: '500',
  color: theme.palette.common.black,
  opacity: 0.6
}));
const AdminCourse = ({ course, recordedSessions }: any) => {
  console.log('recordedSessions', recordedSessions);
  return (
    <Link
      href={
        course?.sessionTime
          ? `/manage/recorded-session/${course.id}`
          : `/manage/courses/${course.id}/add-chapter`
      }
      passHref
    >
      <Box
        sx={{ cursor: 'pointer' }}
        width={'100%'}
        borderRadius={'5px'}
        overflow={'hidden'}
      >
        {course?.image ? (
          <Box
            width={'100%'}
            display={'flex'}
            alignItems={'center'}
            justifyContent={'center'}
            height={'173px'}
            bgcolor={'grey.500'}
            borderRadius={'5px 5px 0 0'}
            position="relative"
          >
            <Image
              alt={'emty'}
              layout="fill"
              objectFit="cover"
              src={
                course?.image && !isEmpty(course?.image?.url)
                  ? course.image?.url
                  : '/images/placeholder.png'
              }
            />
          </Box>
        ) : recordedSessions ? (
          <Box
            width={'100%'}
            display={'flex'}
            alignItems={'center'}
            justifyContent={'center'}
            height={'173px'}
            bgcolor={'grey.500'}
            borderRadius={'5px 5px 0 0'}
          >
            <Image
              alt={'emty'}
              width={'300px'}
              height={'140px'}
              objectFit={'contain'}
              src={'/images/recordedSession.png'}
            />
          </Box>
        ) : (
          <Box
            width={'100%'}
            display={'flex'}
            alignItems={'center'}
            justifyContent={'center'}
            height={'173px'}
            bgcolor={'grey.500'}
            borderRadius={'5px 5px 0 0'}
          >
            <Image
              alt={'emty'}
              width={'90px'}
              height={'90px'}
              src={'/images/empty.svg'}
            />
          </Box>
        )}
        <Box bgcolor={'grey.600'} p={'15px 23px'}>
          <StyledTypo1>{course?.title ?? ''}</StyledTypo1>
        </Box>
        <Box width={'100%'} bgcolor={'grey.700'} p={'10px 5px'}>
          <StyledTypo2>
            {(course?.status
              ? `${course?.status
                  .slice(0, 1)
                  .toUpperCase()}${course?.status.slice(1)}`
              : 'Draft') ?? 'Draft'}
          </StyledTypo2>
        </Box>
      </Box>
    </Link>
  );
};
export default AdminCourse;
