import { UserRole } from 'constant';
import { action } from 'easy-peasy';

const usersModel = {
  users: [],
  fetchUsersSuccess: action((state: any, payload) => {
    state.users = payload
      ? payload.filter((elem: any) => elem?.role !== UserRole.ADMIN)
      : [];
  }),

  editUsersSuccess: action((state: any, payload) => {
    const index = state.users.findIndex((elem: any) => elem?.id === payload.id);
    if (index !== -1) {
      state.users[index] = payload;
    } else {
      state.users.push(payload);
    }
  }),
  deleteUsersSuccess: action((state: any, payload) => {
    state.users = state.users.filter((elem: any) => elem?.id !== payload.id);
  })
};

export default usersModel;
