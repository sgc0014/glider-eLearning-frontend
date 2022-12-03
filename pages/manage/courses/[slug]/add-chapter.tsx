import { Container } from '@mui/system';
import AddCourses from 'views/Admin/AddCourses';
import Main from 'layouts/main';
import Alternate from 'layouts/Alternate';
import withAuth from 'components/WithAuth';
import { UserRole } from 'constant';
function AddCoursesPage() {
  return (
    <Alternate>
      <AddCourses />
    </Alternate>
  );
}
export default withAuth(AddCoursesPage, [UserRole.ADMIN]);
