import { useQuery } from '@tanstack/react-query';
import { fetchCourseDetails, fetchRecordedSession, fetchRecordedSessionDetail } from 'api/api';
import { useStoreActions, useStoreState } from 'easy-peasy';
import { isEmpty } from 'lodash';

const useFetchAdminRecordedSessionDetails = (props: any) => {
  const courseId = props.courseId ?? '';

  const { course } = useStoreState((state: any) => state.adminRecordedSession);

  const { fetchRecordedSessionDetailsSuccess } = useStoreActions(
    (actions: any) => actions.adminRecordedSession
  );
  const { isLoading, isError, data, error } = useQuery({
    queryKey: [courseId],
    queryFn: () => {
      return fetchRecordedSessionDetail(courseId);
    },

    onSuccess: (data) => {
      if (!isEmpty(data)) {
        fetchRecordedSessionDetailsSuccess(data);
      }
    },
    enabled:
      !isEmpty(courseId) &&
      (isEmpty(course) || String(courseId) !== String(course?.id)),
    refetchOnWindowFocus: false
  });

  return { isLoading, error, data };
};

export default useFetchAdminRecordedSessionDetails;
