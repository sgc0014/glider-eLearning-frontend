import { Container } from '@mui/system';
import AddCourses from 'views/AddCourses';
import Main from 'layouts/main';
import Alternate from 'layouts/Alternate';
export default function AddCoursesPage() {
  return (
    <Alternate>
      <AddCourses />
    </Alternate>
  );
}
