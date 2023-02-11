import axios from 'axios';

const instance = axios.create({
  baseURL: process.env.API_URL
});

export const setAuthToken = (token?: string) => {
  if (token) {
    instance.defaults.headers['Authorization'] = `Bearer ${token}`;
  } else {
    delete instance.defaults.headers['Authorization'];
  }
};

export default instance;

//Course
export const fetchCourse = async () => {
  const { data } = await instance.get('/course/list');
  return data;
};

export const fetchUserCourse = async () => {
  const { data } = await instance.get('users/me/course');
  return data;
};

export const userLessonUpdate = async (params: any) => {
  const { data } = await instance.post('users/lesson/add-update', params);
  return data;
};
export const addQuizLesson = async (params: any) => {
  const { data } = await instance.post('users/quiz/add', params);
  return data;
};
export const deleteUserQuizLesson = async (params: any) => {
  const { data } = await instance.post(`users/quiz/${params?.id}/delete`);
  return data;
};

export const fetchCourseDetails = async (id: string) => {
  const { data } = await instance.get(`/course/${id}/details`);
  return data;
};
export const fetchUserCourseDetails = async (id: string) => {
  const { data } = await instance.get(`/users/course/${id}/view`);
  return data;
};

export const createCourse = async (params: any) => {
  const { data } = await instance.post('/course/create', params);
  return data;
};

export const updateCourse = async (params: any) => {
  const { data } = await instance.post(`/course/${params?.id}/update`, params);
  return data;
};

export const deleteCourse = async (id: any) => {
  const { data } = await instance.post(`/course/${id}/delete`);
  return data;
};

export const fetchRecordedSession = async (params?: any) => {
  const query = {
    session: params?.session ?? undefined,
    dateFrom: params?.dateFrom ?? undefined,
    dateTo: params?.dateTo ?? undefined,
    name: params?.name ?? undefined,
    instructor: params?.instructor ?? undefined
  };
  const { data } = await instance.get('/recorded-session/list', {
    params: query
  });
  return data;
};
export const fetchRecordedSessionDetail = async (id: string) => {
  const { data } = await instance.get(`/recorded-session/${id}`);
  return data;
};
export const createRecordedSession = async (params: any) => {
  let p = params;
  if (p && p.attachments && !!p.attachments.length) {
    let oldAttachment = JSON.parse(p.attachments);
    const newAttachment = oldAttachment.map((attachment: any) => {
      delete attachment?.url;
      return attachment;
    });

    p.attachments = JSON.stringify(newAttachment);
  } else {
    p.attachments = '';
  }
  const { data } = await instance.post('/recorded-session/create', { ...p });
  return data;
};

export const updateRecordedSession = async (params: any) => {
  let p = params;
  console.log(p);
  if (p && p.attachments) {
    let oldAttachment =
      typeof p.attachments === 'string'
        ? JSON.parse(p.attachments)
        : p.attachments;
    const newAttachment = oldAttachment.map((attachment: any) => {
      delete attachment?.url;
      return attachment;
    });

    p.attachments = JSON.stringify(newAttachment);
  }
  const { data } = await instance.post(
    `/recorded-session/${params?.id}/update`,
    { ...p }
  );
  return data;
};

export const deleteRecordedSession = async (id: any) => {
  const { data } = await instance.post(`/recorded-session/${id}/delete`);
  return data;
};
//Course

//Chapter
export const fetchCourseChapter = async (courseId: any) => {
  const { data } = await instance.get(`/chapter/${courseId}`);
  return data;
};

export const createChapter = async (params: any) => {
  const { data } = await axios.post(
    process.env.API_URL + '/chapter/create',
    params
  );
  return data;
};

export const updateChapter = async (params: any) => {
  const { data } = await axios.post(
    process.env.API_URL + `/chapter/${params?.id}/update`,
    params
  );
  return data;
};

export const deleteChapter = async (params: any) => {
  const { data } = await instance.post(`/chapter/${params?.id}/delete`);
  return data;
};
//Chapter

//Lessons
export const fetchLesons = async (chapterId: any) => {
  const { data } = await instance.get('/lesson/' + chapterId);
  return data;
};

export const createLesson = async (params: any) => {
  const p = params;
  let oldVideo = p?.type === 'video' ? p?.video : null;
  if (oldVideo && oldVideo.attachment) {
    let oldAttachment =
      typeof oldVideo.attachment === 'string'
        ? JSON.parse(oldVideo.attachment)
        : oldVideo.attachment;
    const newAttachment = oldAttachment.map((attachment: any) => {
      delete attachment?.url;
      return attachment;
    });

    oldVideo.attachment = JSON.stringify(newAttachment);
  }

  const { data } = await instance.post('/lesson/create', {
    ...p,
    video: oldVideo ?? null
  });
  return data;
};

export const updateLesson = async (params: any) => {
  let oldVideo = params?.type === 'video' ? params?.video : null;
  if (oldVideo && oldVideo.attachment) {
    let oldAttachment = JSON.parse(oldVideo.attachment);
    const newAttachment = oldAttachment.map((attachment: any) => {
      delete attachment?.url;
      return attachment;
    });

    oldVideo.attachment = JSON.stringify(newAttachment);
  }

  const { data } = await instance.post(`/lesson/${params?.id}/update`, {
    ...params,
    video: oldVideo ?? null
  });
  return data;
};

export const deleteLesson = async (params: any) => {
  const { data } = await instance.post(`/lesson/${params?.id}/delete`);
  return data;
};
export const fetchStudentInCourse = async (params: any) => {
  const { data } = await instance.get(
    `/users/course/${params?.courseId}/list` + `?role=${params?.role}`,
    { ...params }
  );
  return data;
};
export const assignStudentToCourse = async (params: any) => {
  const { data } = await instance.post(
    `/users/course/${params?.courseId}/add`,
    { ...params }
  );
  return data;
};
//lesson

//User
export const fetchStudents = async (chapterId: any) => {
  const { data } = await instance.get('/lesson/' + chapterId);
  return data;
};
export const fetchMe = async () => {
  const { data } = await instance.get('/users/me/profile');
  return data;
};
export const updateMe = async (params: any) => {
  const { data } = await instance.post('/users/me/profile', {
    ...params
  });
  return data;
};
export const updateMyPassword = async (params: any) => {
  const { data } = await instance.post('/users/me/change-password', {
    ...params
  });
  return data;
};
export const updateCompany = async (params: any) => {
  const { data } = await instance.post('/company/add-update', {
    ...params
  });
  return data;
};
export const fetchInstructorsList = async (role?: any) => {
  const { data } = await instance.get('/users/instructors/list/');
  return data;
};
export const fetchUsersList = async (role?: any) => {
  const { data } = await instance.get('/users/list' + `?role=${role}`);
  return data;
};

export const createUsers = async (params: any) => {
  const { data } = await instance.post('/users/create', params);
  return data;
};

export const updateUsers = async (params: any) => {
  const { data } = await instance.post(`/users/update`, params);
  return data;
};

export const deleteUsers = async (params: any) => {
  const { data } = await instance.post(`/users/${params?.id}/delete`);
  return data;
};
//User

//auth

export const signIn = async (params: any) => {
  const { data } = await instance.post(`/auth/login`, params);
  return data;
};
export const revalidateToken = async (params: any) => {
  const { data } = await axios.post(
    'http://glider-backend-env.eba-qnnndb2c.ap-southeast-1.elasticbeanstalk.com' +
      `/auth/refresh`,
    params
  );
  return data;
};

export const changePassword = async (params: any) => {
  const { data } = await instance.post(`users/me/change-password`, params);
  return data;
};

//auth
