import { useQuery } from '@tanstack/react-query';
import { fetchInstructorsList, fetchUsersList } from 'api/api';
import { UserRole } from 'constant';
import { useStoreActions, useStoreState } from 'easy-peasy';
import { isEmpty } from 'lodash';

const useFetchUsers = ({ role, isRecorded }: any) => {
  const { fetchUsersSuccess, fetchInstructorSuccess } = useStoreActions(
    (actions: any) => actions.users
  );
  const { students, instructors } = useStoreState(
    (actions: any) => actions.users
  );

  const { isLoading, isError, data, error } = useQuery({
    queryKey: [role],
    queryFn: () => {
      if (isRecorded && role === UserRole.MEMBER) {
        return fetchInstructorsList(role);
      }
      return fetchUsersList(role);
    },
    onSuccess: (data) => {
      if (!isEmpty(data)) {
        if (isRecorded) {
          fetchInstructorSuccess(data);
        } else {
          fetchUsersSuccess(data);
        }
      }
    },
    enabled:
      (role === UserRole.INSTRUCTOR && isEmpty(instructors)) ||
      (role === UserRole.MEMBER && isEmpty(students))
  });

  return { isLoading, error, data };
};

export default useFetchUsers;
