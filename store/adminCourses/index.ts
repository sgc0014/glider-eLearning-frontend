import { action } from 'easy-peasy';

const adminCoursesModel = {
  courses: [],
  fetchCourseSuccess: action((state: any, payload) => {
    state.courses = payload;
  }),
  courseCreateSuccess: action((state: any, payload) => {
    state.courses.push(payload);
  })
};

export default adminCoursesModel;
