import { UserRole } from 'constant';
import { action } from 'easy-peasy';
import { isEmpty } from 'lodash';

const usersModel = {
  users: [],
  instructors: [],
  students: [],
  selectedStudents: [],

  fetchUsersSuccess: action((state: any, payload) => {
    if (!isEmpty(payload)) {
      if (payload[0].role === UserRole.INSTRUCTOR) {
        state.instructors = payload;
      } else {
        state.students = payload;
      }
    }
  }),
  fetchInstructorSuccess: action((state: any, payload) => {
    if (!isEmpty(payload)) {
      state.instructors = payload;
    }
  }),
  fetchSelectedStudentSuccess: action((state: any, payload) => {
    state.selectedStudents = payload;
  }),
  editUsersSuccess: action((state: any, payload) => {
    console.log();
    if (payload.role === UserRole.INSTRUCTOR) {
      const index = state.instructors.findIndex(
        (elem: any) => elem?.id === payload.id
      );
      if (index !== -1) {
        state.instructors[index] = payload;
      } else {
        state.instructors.push(payload);
      }
    } else {
      const index = state.students.findIndex(
        (elem: any) => elem?.id === payload.id
      );
      if (index !== -1) {
        state.students[index] = payload;
      } else {
        state.students.push(payload);
      }
    }
  }),
  deleteUsersSuccess: action((state: any, payload) => {
    if (payload.role === UserRole.INSTRUCTOR) {
      state.instructors = state.instructors.filter(
        (elem: any) => elem?.id !== payload.id
      );
    } else {
      state.students = state.students.filter(
        (elem: any) => elem?.id !== payload.id
      );
    }
  })
};

export default usersModel;
