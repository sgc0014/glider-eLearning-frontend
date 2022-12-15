import { Container } from '@mui/system';
import Courses from 'views/RecordedSession';
import Main from 'layouts/main';
import withAuth from 'components/WithAuth';

function CoursesPage() {
  return (
    <Main>
      <Container maxWidth={'lg'}>
        <Courses />
      </Container>
    </Main>
  );
}

export default withAuth(CoursesPage);
