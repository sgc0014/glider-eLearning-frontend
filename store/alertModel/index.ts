import { action } from 'easy-peasy';

const alertModel = {
  alert: {
    isOpen: false,
    message: '',
    severity: ''
  },
  openAlert: action((state: any, payload) => {
    state.isOpen = true;
    state.message = payload.message;
    state.severity = payload.severity;
  }),
  closeAlert: action((state: any, payload) => {
    state.isOpen = false;
    state.message = ''
    state.severity = ''
  })
};

export default alertModel;
