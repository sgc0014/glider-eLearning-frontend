import withAuth from 'components/WithAuth';
import Courses from 'views/RecordedSession/RecordedSessionDetail';
import Main from '../../layouts/main';

function CoursesPage() {
  return (
    <Main>
      <Courses />
    </Main>
  );
}
export default withAuth(CoursesPage);
