import { useQuery } from '@tanstack/react-query';
import { fetchCourseDetails } from 'api/api';
import { useStoreActions, useStoreState } from 'easy-peasy';
import { isEmpty } from 'lodash';

const useFetchAdminCourseDetails = (props: any) => {
  const courseId = props.courseId ?? '';

  const { course } = useStoreState((state: any) => state.adminCourses);

  const { fetchCourseDetailsSuccess } = useStoreActions(
    (actions: any) => actions.adminCourses
  );
  const { isLoading, isError, data, error } = useQuery({
    queryKey: [courseId],
    queryFn: () => {
      return fetchCourseDetails(courseId);
    },

    onSuccess: (data) => {
      if (!isEmpty(data)) {
        fetchCourseDetailsSuccess(data);
      }
    },
    enabled:
      !isEmpty(courseId) &&
      (isEmpty(course) || String(courseId) !== String(course?.id)),
    refetchOnWindowFocus: false
  });

  return { isLoading, error, data };
};

export default useFetchAdminCourseDetails;
