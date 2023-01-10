import { useMutation, useQuery } from '@tanstack/react-query';
import { fetchCourse, fetchRecordedSession, fetchUserCourse } from 'api/api';
import { UserRole } from 'constant';
import { useStoreActions, useStoreState } from 'easy-peasy';
import { isEmpty } from 'lodash';

const useFetchAdminRecordedSession = ({ isAdmin }: any) => {
  const { fetchRecordedSessionSuccess } = useStoreActions(
    (actions: any) => actions.adminRecordedSession
  );
  const { recordedSessions: adminRecordedSession, filter } = useStoreState(
    (state: any) => state.adminRecordedSession
  );

  const { userProfile } = useStoreState((actions: any) => actions.auth);
  const { isLoading, isError, data, error } = useQuery({
    queryFn: () => {
      return fetchRecordedSession();
    },
    onSuccess: (data) => {
      fetchRecordedSessionSuccess({ data: data });
    },
    enabled:
      !filter &&
      (isEmpty(adminRecordedSession) || adminRecordedSession.length === 1)
  });

  return { isLoading, error, data };
};

export default useFetchAdminRecordedSession;
