import withAuth from 'components/WithAuth';
import { UserRole } from 'constant';
import Admin from 'layouts/Admin';
import Settings from 'views/Admin/Settings';

function SettingsPage() {
  return (
    <Admin>
      <Settings />
    </Admin>
  );
}
export default withAuth(SettingsPage, [UserRole.ADMIN]);
