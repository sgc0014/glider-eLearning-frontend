import { useMutation, useQuery } from '@tanstack/react-query';
import { fetchCourse, fetchUserCourse } from 'api/api';
import { UserRole } from 'constant';
import { useStoreActions, useStoreState } from 'easy-peasy';

const useFetchCourse = (props = null) => {
  const { fetchCourseSuccess } = useStoreActions(
    (actions: any) => actions.adminCourses
  );
  const { userProfile } = useStoreState((actions: any) => actions.auth);

  const { isLoading, isError, data, error } = useQuery({
    queryKey: ['fetchCourse'],
    queryFn: () => {
      if (userProfile?.role === UserRole.ADMIN) {
        return fetchCourse();
      }
      return fetchUserCourse();
    },
    onSuccess: (data) => {
      fetchCourseSuccess(data);
    }
  });

  return { isLoading, error, data };
};

export default useFetchCourse;
