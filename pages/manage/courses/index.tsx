import { Container } from '@mui/system';
import Courses from 'views/Courses';
import Main from 'layouts/main';
import withAuth from 'components/WithAuth';
import { UserRole } from 'constant';

function CoursesPage() {
  return (
    <Main>
      <Container maxWidth={'lg'}>
        <Courses />
      </Container>
    </Main>
  );
}
export default withAuth(CoursesPage, [UserRole.ADMIN]);
