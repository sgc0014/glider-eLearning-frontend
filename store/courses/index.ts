import { action } from 'easy-peasy';

const coursesModel = {
  courses: [],
  addToCourses: action((state: any, payload) => {
    state.courses.push(payload);
  })
};

export default coursesModel;
