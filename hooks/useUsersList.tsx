import { useQuery } from '@tanstack/react-query';
import { fetchUsersList } from 'api/api';
import { useStoreActions } from 'easy-peasy';

const useFetchUsers = () => {
  const {  fetchUsersSuccess } = useStoreActions(
    (actions: any) => actions.users
  );
  const { isLoading, isError, data, error } = useQuery({
    queryFn: () => {
      return fetchUsersList();
    },
    onSuccess: (data) => {
      fetchUsersSuccess(data);
    }
  });

  return { isLoading, error, data };
};

export default useFetchUsers;
