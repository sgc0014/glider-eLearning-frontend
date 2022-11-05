import { action } from 'easy-peasy';

const adminCoursesModel = {
  courses: [],
  fetchCourseSuccess: action((state: any, payload) => {
    state.courses = payload;
  }),
  courseCreateSuccess: action((state: any, payload) => {
    state.courses.push(payload);
  }),

  chapters: [],
  fetchChapterSuccess: action((state: any, payload) => {
    state.chapters = payload;
  }),
  chapterCreateSuccess: action((state: any, payload) => {
    state.chapters.push(payload);
  }),

  lessons: [],
  fetchLessonsSuccess: action((state: any, payload) => {
    state.lessons = payload;
  }),
  lessonsCreateSuccess: action((state: any, payload) => {
    state.lessons.push(payload);
  })
};

export default adminCoursesModel;
