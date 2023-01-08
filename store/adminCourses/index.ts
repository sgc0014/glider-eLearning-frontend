import { action } from 'easy-peasy';
import { orderBy } from 'lodash';

const adminCoursesModel = {
  courses: [],
  course: {},
  fetchCourseSuccess: action((state: any, payload) => {
    state.courses = payload;
  }),
  courseCreateSuccess: action((state: any, payload) => {
    const courseExists = state.courses.findIndex(
      (elem: any) => elem.id === payload.id
    );
    if (courseExists !== -1) {
      state.courses[courseExists] = {
        ...state.courses[courseExists],
        ...payload
      };
    } else {
      state.courses.push(payload);
    }
  }),
  courseUpdateSuccess: action((state: any, payload) => {
    state.course = {
      ...state.course,
      ...payload
    };
  }),
  fetchCourseDetailsSuccess: action((state: any, payload) => {
    state.course = payload;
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
    const chapterExists = state.course.chapters.findIndex(
      (elem: any) => elem.id === payload.id
    );
    if (chapterExists !== -1) {
      state.course.chapters[chapterExists] = payload;
    } else {
      state.course.chapters.push(payload);
    }
  }),
  chapterDeleteSuccess: action((state: any, payload) => {
    state.course.chapters = state.course?.chapters?.filter(
      (elem: any) => elem.id !== payload?.id
    );
  }),
  lessons: [],
  fetchLessonsSuccess: action((state: any, payload) => {
    state.lessons = payload;
  }),
  lessonsCreateSuccess: action((state: any, payload) => {
    let chapterIndex = state.course.chapters.findIndex(
      (elem: any) => elem.id === payload?.chapterId
    );
    console.log('chapterIndex', chapterIndex);
    if (chapterIndex !== -1) {
      let lessonsIndex = state.course.chapters[chapterIndex].lessons.findIndex(
        (elem: any) => elem.id === payload?.id
      );
      console.log('lessonsIndex', lessonsIndex);

      if (lessonsIndex !== -1) {
        state.course.chapters[chapterIndex].lessons[lessonsIndex] = payload;
      } else {
        let oldLessons = state.course.chapters[chapterIndex].lessons;

        state.course.chapters[chapterIndex].lessons = orderBy(
          [...oldLessons, payload],
          ['orderNo']
        );
      }
    }
  }),
  lessonDeleteSuccess: action((state: any, payload) => {
    let chapterIndex = state.course.chapters.findIndex(
      (elem: any) => elem.id === payload?.chapterId
    );
    if (chapterIndex !== -1) {
      state.course.chapters[chapterIndex].lessons = state.course.chapters[
        chapterIndex
      ].lessons.filter(
        (item: any) =>
          item.videoId !== payload.videoId ||
          item.pdfId !== payload.pdfId ||
          item.quizId !== payload.quizId
      );
    }
  })
};

export default adminCoursesModel;
