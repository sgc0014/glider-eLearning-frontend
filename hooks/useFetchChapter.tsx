import { useQuery } from '@tanstack/react-query';
import { fetchCourseChapter } from 'api/api';
import { useStoreActions } from 'easy-peasy';

const useFetchChapter = (props: any) => {
  const { fetchChapterSuccess } = useStoreActions(
    (actions: any) => actions.adminCourses
  );
  const { isLoading, isError, data, error } = useQuery({
    queryFn: () => {
      return fetchCourseChapter(props.id);
    },
    onSuccess: (data) => {
      fetchChapterSuccess(data);
    }
  });

  return { isLoading, error, data };
};

export default useFetchChapter;
