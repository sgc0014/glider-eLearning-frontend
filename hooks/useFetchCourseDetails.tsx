import { useQuery } from '@tanstack/react-query';
import { fetchCourseDetails } from 'api/api';
import { useStoreActions, useStoreState } from 'easy-peasy';
import { isEmpty } from 'lodash';

const useFetchCourseDetails = (props: any) => {
  const courseId = props.courseId ?? '';

  const { course } = useStoreState((state: any) => state.adminCourses);

  const { fetchCourseDetailsSuccess } = useStoreActions(
    (actions: any) => actions.adminCourses
  );
  const { isLoading, isError, data, error } = useQuery({
    queryKey: ['fetchCourseDetails', courseId],
    queryFn: () => {
      return courseId && fetchCourseDetails(courseId);
    },

    onSuccess: (data) => {
      fetchCourseDetailsSuccess(data);
    },
    enabled: isEmpty(course) || courseId !== course?.id,
    refetchOnWindowFocus: false
  });

  return { isLoading, error, data };
};

export default useFetchCourseDetails;
