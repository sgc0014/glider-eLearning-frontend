import Courses from 'views/Courses/CoursesDetail';
import Main from 'layouts/main';
import withAuth from 'components/WithAuth';

 function CoursesPage() {
  return (
    <Main>
      <Courses />
    </Main>
  );
}
export default withAuth(CoursesPage);
