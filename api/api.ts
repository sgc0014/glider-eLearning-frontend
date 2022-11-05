import axios from 'axios';

const instance = axios.create({
  baseURL: process.env.API_URL
});
//Course
export const fetchCourse = async () => {
  const { data } = await instance.get('/course');
  return data;
};

export const createCourse = async (params: any) => {
  const { data } = await instance.post('/course/create', params);
  return data;
};
//Course

//Chapter
export const fetchCourseChapter = async (courseId: any) => {
  const { data } = await instance.get('/chapter/' + courseId);
  return data;
};

export const createChapter = async (params: any) => {
  const { data } = await axios.post(
    process.env.API_URL + '/chapter/create',
    params
  );
  return data;
};
//Chapter


//Lessons
export const fetchLesons = async (chapterId: any) => {
  const { data } = await instance.get('/lesson/' + chapterId);
  return data;
};

export const createLesson = async (params: any) => {
  const { data } = await instance.post('/lesson/create', params);
  return data;
};
