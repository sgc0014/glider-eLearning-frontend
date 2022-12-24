import { action } from 'easy-peasy';
import { orderBy } from 'lodash';

const adminRecordedSession = {
  recordedSessions: [],
  recordedSession: {},
  filter: false,
  fetchRecordedSessionSuccess: action((state: any, payload) => {
    state.recordedSessions = payload.data;
    state.filter = payload.filter;
  }),
  recordedSessionCreateSuccess: action((state: any, payload) => {
    const courseExists = state.recordedSessions.findIndex(
      (elem: any) => elem?.id === payload?.id
    );
    if (courseExists !== -1) {
      state.recordedSessions[courseExists] = payload;
    } else {
      state.recordedSessions.push(payload);
    }
  }),
  recordedSessionUpdateSuccess: action((state: any, payload) => {
    state.recordedSession = {
      ...state.recordedSession,
      ...payload
    };
  }),
  fetchRecordedSessionDetailsSuccess: action((state: any, payload) => {
    state.recordedSession = payload;
  }),
  recordedSessionDeleteSuccess: action((state: any, payload) => {
    state.recordedSession = {};
    state.recordedSessions = state.recordedSessions.filter(
      (item: any) => item.id !== payload.id
    );
  })
};

export default adminRecordedSession;
