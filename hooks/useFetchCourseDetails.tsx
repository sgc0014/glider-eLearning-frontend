import { useQuery } from '@tanstack/react-query';
import { fetchCourseDetails } from 'api/api';
import { useStoreActions } from 'easy-peasy';

const useFetchCourseDetails = (props: any) => {
  const courseId = props.courseId ?? '';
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
    }
  });

  return { isLoading, error, data };
};

export default useFetchCourseDetails;
