import axios from 'axios';

const instance = axios.create({
  baseURL: process.env.API_URL
});

export const fetchCourse = async () => {
  const { data } = await instance.get('/course');
  return data;
};

export const createCourse = async (params: any) => {
  const { data } = await instance.post('/course/create', params);
  return data;
};
