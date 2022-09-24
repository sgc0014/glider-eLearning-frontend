import { Container } from '@mui/system';
import Courses from 'views/Courses';
import Main from '../../layouts/main';

export default function CoursesPage() {
  return (
    <Main>
      <Container maxWidth={'lg'}>
        <Courses />
      </Container>
    </Main>
  );
}
