import { action, createStore } from 'easy-peasy';
import adminCoursesModel from './adminCourses';
import authModel from './auth';
import coursesModel from './courses';

const model = {
  courses: coursesModel,
  adminCourses: adminCoursesModel,
  auth: authModel,
  todo: [],
  loading: false,
  
};
const store = createStore({
  ...model
});

export default store;
