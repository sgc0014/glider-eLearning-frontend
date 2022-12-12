import { useMutation, useQuery } from '@tanstack/react-query';
import { fetchCourse, fetchRecordedSession, fetchUserCourse } from 'api/api';
import { UserRole } from 'constant';
import { useStoreActions, useStoreState } from 'easy-peasy';
import { isEmpty } from 'lodash';

const useFetchAdminRecordedSession = ({ isAdmin }: any) => {
  const { fetchRecordedSessionSuccess } = useStoreActions(
    (actions: any) => actions.adminRecordedSession
  );
  const { recordedSession: adminRecordedSession } = useStoreState(
    (state: any) => state.adminRecordedSession
  );

  const { userProfile } = useStoreState((actions: any) => actions.auth);
  const { isLoading, isError, data, error } = useQuery({
    queryFn: () => {
      if (userProfile?.role === UserRole.ADMIN) {
        return fetchRecordedSession();
      }
    },
    onSuccess: (data) => {
      fetchRecordedSessionSuccess(data);
    },
    enabled: isAdmin && isEmpty(adminRecordedSession)
  });

  return { isLoading, error, data };
};

export default useFetchAdminRecordedSession;
