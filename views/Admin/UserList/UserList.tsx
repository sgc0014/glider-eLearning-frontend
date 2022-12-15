import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { styled, TypographyProps } from '@mui/system';
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { Button, Grid, InputAdornment, OutlinedInput } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import { useStoreActions, useStoreState } from 'easy-peasy';
import useFetchCourse from 'hooks/useFetchCourse';
import CustomTable from './components/Table/Table';
import AddUser from './components/AddUser';
import useFetchUsers from 'hooks/useUsersList';
import { useMutation } from '@tanstack/react-query';
import { deleteUsers } from 'api/api';
import DeleteConfirmation from './components/DeleteConfirmation';
import { UserRole } from 'constant';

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
function UserList() {
  const { students, instructors } = useStoreState(
    (actions: any) => actions.users
  );
  console.log('students',students, instructors);
  const [value, setValue] = React.useState(0);
  const [activeId, setActiveId] = React.useState(null);
  const [openEditModal, setOpenEditModal] = React.useState(null);
  const [isOnlyView, setIsOnlyView] = React.useState(false);
  const [openDeleteModal, setOpenDeleteModal] = React.useState(null);
  const { isLoading, error } = useFetchUsers({
    role: value === 0 ? UserRole.MEMBER : UserRole.INSTRUCTOR
  });
  const [isStudent, setIsStudent] = React.useState(false);
  React.useEffect(() => {
    if (value === 0) {
      setIsStudent(true);
    } else {
      setIsStudent(false);
    }
  }, [value]);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const deleteMutation: any = useMutation({
    mutationFn: (params) => {
      return deleteUsers(params);
    }
  });
  return (
    <Box>
      <StyledTypo>Userlist</StyledTypo>
      <Box mt={'25px'} p={'24px'} sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab label="Student List" {...a11yProps(0)} />
          <Tab label="Instructors" {...a11yProps(1)} />
        </Tabs>
        <Box display={'flex'} justifyContent={'flex-end'} flex={1} padding={'0'}>
          <AddUser
            openModal={openEditModal}
            activeId={activeId}
            isStudent={isStudent}
            setActiveId={setActiveId}
            setOpenModal={setOpenEditModal}
            setIsOnlyView={setIsOnlyView}
            isOnlyView={isOnlyView}
          />
          <DeleteConfirmation
            openModal={openDeleteModal}
            activeId={activeId}
            isStudent={isStudent}
            setActiveId={setActiveId}
            setOpenModal={setOpenDeleteModal}
          />
        </Box>
      </Box>
      <TabPanel value={value} index={0}>
        <CustomTable
          users={students}
          setOpenEditModal={setOpenEditModal}
          setActiveId={setActiveId}
          isStudent={isStudent}
          setOpenDeleteModal={setOpenDeleteModal}
          setIsOnlyView={setIsOnlyView}
          isOnlyView={isOnlyView}
        />
      </TabPanel>
      <TabPanel value={value} index={1}>
        <CustomTable
          users={instructors}
          setOpenEditModal={setOpenEditModal}
          setActiveId={setActiveId}
          isStudent={isStudent}
          setOpenDeleteModal={setOpenDeleteModal}
          setIsOnlyView={setIsOnlyView}
          isOnlyView={isOnlyView}
        />
      </TabPanel>
    </Box>
  );
}
export const Courses = ({ course }: any) => {
  return (
    <Link href={`/admin/courses/${course.id}/add-chapter`} passHref>
      <Box
        sx={{ cursor: 'pointer' }}
        width={'100%'}
        borderRadius={'5px'}
        overflow={'hidden'}
      >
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
            src={
              course?.imageUrl && course.imageUrl.includes('http')
                ? course?.imageUrl
                : '/images/empty.svg'
            }
          />
        </Box>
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
export default UserList;
