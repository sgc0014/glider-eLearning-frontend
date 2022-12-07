import { action } from 'easy-peasy';

const coursesModel = {
  courses: [],
  course: {},
  addToCourses: action((state: any, payload) => {
    state.courses.push(payload);
  }),
  fetchCourseSuccess: action((state: any, payload) => {
    state.courses = payload;
  }),
  fetchCourseDetailsSuccess: action((state: any, payload) => {
    state.course = payload;
  })
};

export default coursesModel;
