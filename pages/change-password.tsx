import withAuth from 'components/WithAuth';
import Admin from 'layouts/Admin';
import Minimum from 'layouts/Minimum';
import ChangePassword from 'views/ChangePassword';

function ChangePasswordPage() {
  return (
    <Minimum>
      <ChangePassword />
    </Minimum>
  );
}
export default withAuth(ChangePasswordPage, null, {
  byPassChangeCondition: true
});
