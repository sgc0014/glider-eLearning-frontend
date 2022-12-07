import { useMutation, useQuery } from '@tanstack/react-query';
import { fetchCourse, fetchUserCourse } from 'api/api';
import { UserRole } from 'constant';
import { useStoreActions, useStoreState } from 'easy-peasy';
import { isEmpty } from 'lodash';

const useFetchCourse = () => {
  const { fetchCourseSuccess } = useStoreActions(
    (actions: any) => actions.courses
  );
  const { courses } = useStoreState((state: any) => state.courses);

  const { isLoading, isError, data, error } = useQuery({
    queryFn: () => {
      return fetchUserCourse();
    },
    onSuccess: (data) => {
      fetchCourseSuccess(data);
    },
    enabled: isEmpty(courses)
  });

  return { isLoading, error, data };
};

export default useFetchCourse;
