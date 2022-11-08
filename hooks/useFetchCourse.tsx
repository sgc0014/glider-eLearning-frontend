import { useMutation, useQuery } from '@tanstack/react-query';
import { fetchCourse } from 'api/api';
import { useStoreActions, useStoreState } from 'easy-peasy';

const useFetchCourse = (props = null) => {
  const { fetchCourseSuccess } = useStoreActions(
    (actions: any) => actions.adminCourses
  );

  const { isLoading, isError, data, error } = useQuery({
    queryKey: ['fetchCourse'],
    queryFn: () => {
      return fetchCourse();
    },
    onSuccess: (data) => {
      fetchCourseSuccess(data);
    }
  });

  return { isLoading, error, data };
};

export default useFetchCourse;
