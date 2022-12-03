/* eslint-disable react/display-name */
import { useRouter } from 'next/router';
import _ from 'lodash';
import { useStoreActions, useStoreState } from 'easy-peasy';
import { setAuthToken } from 'api/api';

const withAuth =
  (WrappedComponent: any, roles?: null | string[]) => (props: any) => {
    // checks whether we are on client / browser or server.
    if (typeof window !== 'undefined') {
      const router = useRouter();

      const token = localStorage.getItem('access_token');
      const userProfile = localStorage.getItem('userProfile');
      const { loadUser } = useStoreActions((actions: any) => actions.auth);

      if (!token || !userProfile) {
        // not logged in so redirect to login page with the return url
        router.push('/login');
        return null;
      }
      loadUser();
      if (roles) {
        let user = JSON.parse(userProfile);
        const check = _.intersection(roles, [user.role]);
        if (check.length === 0) {
          // role not authorised so redirect to home page
          router.push('/');
          return null;
        }
      }
      return <WrappedComponent {...props} />;
    }

    // If we are on server, return null
    return null;
  };

export default withAuth;
