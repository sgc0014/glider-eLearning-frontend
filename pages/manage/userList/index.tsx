import withAuth from 'components/WithAuth';
import { UserRole } from 'constant';
import Admin from 'layouts/Admin';
import UserList from 'views/Admin/UserList';

function UserListPage() {
  return (
    <Admin>
      <UserList />
    </Admin>
  );
}
export default withAuth(UserListPage, [UserRole.ADMIN]);
