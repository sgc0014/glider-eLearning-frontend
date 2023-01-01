import { action } from 'easy-peasy';

const coursesModel = {
  courses: [],
  course: {},
  addToCourses: action((state: any, payload) => {
    state.courses.push(payload);
  }),
  fetchCourseSuccess: action((state: any, payload) => {
    state.courses = payload;
  }),
  fetchCourseDetailsSuccess: action((state: any, payload) => {
    state.course = payload;
  }),
  updateLesson: action((state: any, payload) => {
    const chapterIndex = state.course.chapters.findIndex(
      (chapter: any) => chapter?.id === payload?.chapterId
    );
    if (chapterIndex !== -1) {
      const lessonIndex = state.course.chapters[chapterIndex].lessons.findIndex(
        (lesson: any) => lesson?.id === payload.lessonId
      );
      if (lessonIndex !== -1) {
        state.course.chapters[chapterIndex].lessons[lessonIndex] = {
          ...state.course.chapters[chapterIndex].lessons[lessonIndex],
          ...payload
        };
      }
    }
  })
};

export default coursesModel;
