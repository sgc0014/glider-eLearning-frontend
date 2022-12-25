import { setAuthToken } from 'api/api';
import { action } from 'easy-peasy';

const authModel = {
  userProfile: {},
  isAuthenticated: false,
  loading: true,

  authLoading: action((state: any, payload) => {
    state.loading = true;
  }),
  loadUser: action((state: any, payload) => {

    const accessToken = localStorage.getItem('accessToken');
    if (accessToken) {
      setAuthToken(accessToken);
      if (payload) {
        state.isAuthenticated = true;
        state.userProfile = payload;
      } else {
        setAuthToken();
        state.isAuthenticated = false;
        state.userProfile = {};
      }
    }
    state.loading = false;
  }),
  updateCompany: action((state: any, payload) => {
    state.userProfile.company = { ...state.userProfile.company, ...payload };
    state.loading = false;
  }),
  updateProfile: action((state: any, payload) => {
    state.userProfile = { ...state.userProfile, ...payload };
    state.loading = false;
  }),
  signInSuccess: action((state: any, payload) => {
    localStorage.setItem('accessToken', payload.accessToken);
    localStorage.setItem('refreshToken', payload.refreshToken);

    localStorage.setItem('userProfile', JSON.stringify(payload.user));
    setAuthToken(payload.accessToken);

    state.isAuthenticated = true;
    state.userProfile = payload.user;
    state.loading = false;
    if (payload.router) {
      payload.router.push('/');
    }
  }),
  signOutSuccess: action((state: any, payload) => {
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('expiresAt');

    localStorage.removeItem('userProfile');
    state.isAuthenticated = false;
    state.userProfile = {};
    state.loading = false;
    if (payload) {
      payload.push('/login');
    }
  })
};

export default authModel;
