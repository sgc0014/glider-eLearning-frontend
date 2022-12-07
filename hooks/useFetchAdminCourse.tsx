import { useMutation, useQuery } from '@tanstack/react-query';
import { fetchCourse, fetchUserCourse } from 'api/api';
import { UserRole } from 'constant';
import { useStoreActions, useStoreState } from 'easy-peasy';
import { isEmpty } from 'lodash';

const useAdminFetchCourse = ({ isAdmin }: any) => {
  const { fetchCourseSuccess } = useStoreActions(
    (actions: any) => actions.adminCourses
  );
  const { courses: adminCourses } = useStoreState(
    (state: any) => state.adminCourses
  );

  const { userProfile } = useStoreState((actions: any) => actions.auth);
  const { isLoading, isError, data, error } = useQuery({
    queryFn: () => {
      if (userProfile?.role === UserRole.ADMIN) {
        return fetchCourse();
      }
    },
    onSuccess: (data) => {
      fetchCourseSuccess(data);
    },
    enabled: isAdmin && isEmpty(adminCourses)
  });

  return { isLoading, error, data };
};

export default useAdminFetchCourse;
