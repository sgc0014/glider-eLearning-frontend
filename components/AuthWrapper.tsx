import { useQuery } from '@tanstack/react-query';
import { useStoreActions } from 'easy-peasy';
import React, { useEffect } from 'react';
import { fetchMe, setAuthToken } from 'api/api';
import { useRouter } from 'next/router';

function AuthWrapper({ children }: any) {
  const { loadUser, signOutSuccess } = useStoreActions(
    (actions: any) => actions.auth
  );
  const router = useRouter();
  useEffect(() => {
    fetchUser();
  }, []);
  const fetchUser = async () => {
    try {
      if (localStorage['accessToken']) {
        setAuthToken(localStorage['accessToken']);
      }
      const user = await fetchMe();
      loadUser(user);
    } catch (error) {
      signOutSuccess(router);
    }
  };

  return <div>{children}</div>;
}

export default AuthWrapper;
