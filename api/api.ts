import axios from 'axios';

const instance = axios.create({
  baseURL: process.env.API_URL
});
export const fetchSomething = async () => {
  const { data } = await axios.get('/');
  return data;
};
