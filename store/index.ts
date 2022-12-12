import { action, actionOn, createStore } from 'easy-peasy';
import { createWrapper, HYDRATE } from 'next-redux-wrapper';
import adminCoursesModel from './adminCourses';
import alertModel from './alertModel';
import authModel from './auth';
import coursesModel from './courses';
import recordedSessionModel from './adminRecordedSession';
import usersModel from './users';
import adminRecordedSession from './adminRecordedSession';

const model = {
  courses: coursesModel,
  adminCourses: adminCoursesModel,
  auth: authModel,
  users: usersModel,
  adminRecordedSession: adminRecordedSession,
  todo: [],
  loading: false,
  alert: alertModel,
  ssrHydrate: actionOn(
    () => HYDRATE,
    (state, target) => {
      state = target.payload;
    }
  )
};
const initStore = () => {
  return createStore(model);
};

export const wrapper = createWrapper(initStore);
