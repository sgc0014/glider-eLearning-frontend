import { setAuthToken } from 'api/api';
import { action } from 'easy-peasy';

const authModel = {
  userProfile: {},
  isAuthenticated: false,
  loading: false,

  authLoading: action((state: any, payload) => {
    state.loading = true;
  }),
  loadUser: action((state: any, payload) => {
    const token = localStorage.getItem('access_token');
    const userProfile = localStorage.getItem('userProfile');

    if (token && userProfile) {
      setAuthToken(token);
      state.isAuthenticated = true;
      state.userProfile = JSON.parse(userProfile);
    } else {
      setAuthToken();
      state.isAuthenticated = false;
      state.userProfile = {};
    }
    state.loading = false;
  }),
  signInSuccess: action((state: any, payload) => {
    localStorage.setItem('access_token', payload.access_token);
    localStorage.setItem('userProfile', JSON.stringify(payload.user));

    state.isAuthenticated = true;
    state.userProfile = payload.user;
    state.loading = false;
  }),
  signOutSuccess: action((state: any, payload) => {
  
    state.isAuthenticated = false;
    state.userProfile = {};
    state.loading = false;
  })
};

export default authModel;
