import withAuth from 'components/WithAuth';
import { UserRole } from 'constant';
import Admin from 'layouts/Admin';
import AddCourses from 'views/Admin/RecordedSession/AddRecordedSession';
function AddCoursesPage() {
  return (
    <Admin>
      <AddCourses />
    </Admin>
  );
}
export default withAuth(AddCoursesPage, [UserRole.ADMIN]);
