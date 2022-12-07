import { useQuery } from '@tanstack/react-query';
import { fetchUsersList } from 'api/api';
import { UserRole } from 'constant';
import { useStoreActions, useStoreState } from 'easy-peasy';
import { isEmpty } from 'lodash';

const useFetchUsers = ({ role }: any) => {
  const { fetchUsersSuccess } = useStoreActions(
    (actions: any) => actions.users
  );
  const { students, instructors } = useStoreState(
    (actions: any) => actions.users
  );
 
  const { isLoading, isError, data, error } = useQuery({
    queryKey: [role],
    queryFn: () => {
      return fetchUsersList(role);
    },
    onSuccess: (data) => {
      if (!isEmpty(data)) {
        fetchUsersSuccess(data);
      }
    },
    enabled:
      (role === UserRole.INSTRUCTOR && isEmpty(instructors)) ||
      (role === UserRole.MEMBER && isEmpty(students))
  });

  return { isLoading, error, data };
};

export default useFetchUsers;
