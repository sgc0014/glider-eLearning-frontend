import { action } from 'easy-peasy';

const usersModel = {
  users: [],
  fetchUsersSuccess: action((state: any, payload) => {
    state.users = payload
      ? payload.filter((elem: any) => elem?.role !== 'admin')
      : [];
  })
};

export default usersModel;
