import { useQuery } from '@tanstack/react-query';
import { fetchUsersList } from 'api/api';
import { useStoreActions } from 'easy-peasy';

const useFetchUsers = ({ role }: any) => {
  const { fetchUsersSuccess } = useStoreActions(
    (actions: any) => actions.users
  );
  const { isLoading, isError, data, error } = useQuery({
    queryFn: () => {
      return fetchUsersList(role);
    },
    onSuccess: (data) => {
      fetchUsersSuccess(data);
    },
    queryKey: [role]
  });

  return { isLoading, error, data };
};

export default useFetchUsers;
