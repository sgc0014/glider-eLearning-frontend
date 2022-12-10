import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { styled, TypographyProps } from '@mui/system';
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { Button, Grid, InputAdornment, OutlinedInput } from '@mui/material';
import Image from 'next/image';
import AddCourseModal from './components/AddCourseModal';
import Link from 'next/link';
import { useStoreActions, useStoreState } from 'easy-peasy';
import useFetchCourse from 'hooks/useFetchCourse';
import useAdminFetchCourse from 'hooks/useFetchAdminCourse';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`
  };
}

const StyledTypo = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '36px',
  lineHeight: '43px',
  fontWeight: '400',
  color: theme.palette.common.black
}));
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
function Dashboard() {
  useAdminFetchCourse({ isAdmin: true });
  const { courses } = useStoreState((actions: any) => actions.adminCourses);

  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  return (
    <Box>
      <StyledTypo>Courses</StyledTypo>
      <Box mt={'25px'} sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab label="Courses" {...a11yProps(0)} />
          {/* <Tab label="Instructors" {...a11yProps(1)} /> */}
          <AddCourseModal />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        <Box>
          <Box mb={'20px'}>
            <OutlinedInput
              fullWidth
              id="outlined-adornment-password"
              type={'text'}
              value={''}
              onChange={() => {}}
              startAdornment={
                <InputAdornment sx={{ marginRight: '14px' }} position="end">
                  <Image
                    src={'/images/topbar/search.svg'}
                    width={'19px'}
                    height={'19px'}
                    alt={'image'}
                  />
                </InputAdornment>
              }
              placeholder={'search here for health Tips, Lectures & Courses'}
            />
          </Box>
          <Grid container spacing={2}>
            {courses.map((course: any) => (
              <Grid key={course?.id} item xs={4}>
                <Courses course={course} />
              </Grid>
            ))}
          </Grid>
        </Box>
      </TabPanel>
      <TabPanel value={value} index={1}>
        Item Two
      </TabPanel>
    </Box>
  );
}
export const Courses = ({ course }: any) => {
  return (
    <Link href={`/manage/courses/${course.id}/add-chapter`} passHref>
      <Box
        sx={{ cursor: 'pointer' }}
        width={'100%'}
        borderRadius={'5px'}
        overflow={'hidden'}
      >
        {course?.imageUrl && course.imageUrl.includes('http') ? (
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
              src={course?.imageUrl}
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
          <StyledTypo2>DRAFT</StyledTypo2>
        </Box>
      </Box>
    </Link>
  );
};
export default Dashboard;
