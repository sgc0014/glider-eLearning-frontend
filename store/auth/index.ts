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
    const token = localStorage.getItem('refreshToken');
    const accessToken = localStorage.getItem('accessToken');

    const userProfile = localStorage.getItem('userProfile');

    // GET /users/me 
    // if (status === 401)
    // refresh token [POST /auth/refresh]

    if (accessToken && userProfile) {
      setAuthToken(accessToken);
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
    localStorage.setItem('refreshToken', payload.refreshToken);
    localStorage.setItem('accessToken', payload.accessToken);
    let time = new Date(new Date().getTime() + 60 * 60000).getTime();
    localStorage.setItem('expiresAt', String(time));

    localStorage.setItem('userProfile', JSON.stringify(payload.user));

    state.isAuthenticated = true;
    state.userProfile = payload.user;
    state.loading = false;
  }),
  signOutSuccess: action((state: any, payload) => {
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('expiresAt');

    localStorage.removeItem('userProfile');
    state.isAuthenticated = false;
    state.userProfile = {};
    state.loading = false;
  })
};

export default authModel;
