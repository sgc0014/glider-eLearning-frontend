import { useQuery } from '@tanstack/react-query';
import { fetchLesons } from 'api/api';
import { useStoreActions } from 'easy-peasy';

const useFetchLesson = (props: any) => {
  const { fetchLessonsSuccess } = useStoreActions(
    (actions: any) => actions.adminCourses
  );
  const { isLoading, isError, data, error } = useQuery({
    queryFn: () => {
      return fetchLesons(props.id);
    },
    onSuccess: (data) => {
      fetchLessonsSuccess(data);
    }
  });

  return { isLoading, error, data };
};

export default useFetchLesson;
