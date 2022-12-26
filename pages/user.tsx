import { Container } from '@mui/system';
import User from 'views/User';
import Main from 'layouts/main';
import withAuth from 'components/WithAuth';

function UserPage() {
  return (
    <Main>
      <Container maxWidth={'lg'}>
        <User />
      </Container>
    </Main>
  );
}

export default withAuth(UserPage);
