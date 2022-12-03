import withAuth from 'components/WithAuth';
import { UserRole } from 'constant';
import Admin from 'layouts/Admin';
import Dashboard from 'views/Admin/Dashboard';

 function DashboardPage() {
  return (
    <Admin>
      <Dashboard />
    </Admin>
  );
}
export default withAuth(DashboardPage, [UserRole.ADMIN]);
