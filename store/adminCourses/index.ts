import { action } from 'easy-peasy';

const adminCoursesModel = {
  courses: [],
  course: {},
  fetchCourseSuccess: action((state: any, payload) => {
    state.courses = payload;
  }),
  courseCreateSuccess: action((state: any, payload) => {
    state.courses.push(payload);
  }),
  fetchCourseDetailsSuccess: action((state: any, payload) => {
    state.course = payload[0];
  }),
  courseDeleteSuccess: action((state: any, payload) => {
    state.course = {};
    state.courses = state.courses.filter((item: any) => item.id !== payload.id);
  }),

  chapters: [],
  fetchChapterSuccess: action((state: any, payload) => {
    state.chapters = payload;
  }),
  chapterCreateSuccess: action((state: any, payload) => {
    const chapterExists = state.chapters.findIndex(
      (elem: any) => elem.id === payload.id
    );
    if (chapterExists !== -1) {
      state.chapters[chapterExists] = payload;
    }
    state.chapters.push(payload);
  }),

  lessons: [],
  fetchLessonsSuccess: action((state: any, payload) => {
    state.lessons = payload;
  }),
  lessonsCreateSuccess: action((state: any, payload) => {
    const lessonExists = state.lessons.findIndex(
      (elem: any) => elem.id === payload.id
    );
    if (lessonExists !== -1) {
      state.lessons[lessonExists] = payload;
    }
    state.lessons.push(payload);
  })
};

export default adminCoursesModel;
