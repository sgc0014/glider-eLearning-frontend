/* eslint-disable react/display-name */
import { useRouter } from 'next/router';
import _ from 'lodash';
import { useStoreActions, useStoreState } from 'easy-peasy';
import { setAuthToken } from 'api/api';

const parseJwt = (token: string) => {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch (e) {
    return null;
  }
};

const withAuth =
  (WrappedComponent: any, roles?: null | string[], condition?: any) =>
  (props: any) => {
    // checks whether we are on client / browser or server.
    if (typeof window !== 'undefined') {
      const router = useRouter();

      const localProfile = localStorage.getItem('userProfile');
      const accessToken = localStorage.getItem('accessToken');
      const refreshToken = localStorage.getItem('refreshToken');

      const { loadUser, signOutSuccess } = useStoreActions(
        (actions: any) => actions.auth
      );

      if (accessToken) {
        const decodedJwt = parseJwt(accessToken);
        if (decodedJwt.exp * 1000 < Date.now()) {
          // not logged in so redirect to login page with the return url
          signOutSuccess();
          return null;
        }
      }

      const userProfile = localProfile ? JSON.parse(localProfile) : null;

      loadUser();
      // if (!condition?.byPassChangeCondition) {
      //   if (userProfile?.passwordExpired) {
      //     router.push('/change-password');
      //     return null;
      //   }
      // }

      if (roles) {
        let user = userProfile;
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
