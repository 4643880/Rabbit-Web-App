import config from '../config/env.config.js';
import axios from 'axios';

const api = axios.create({
  baseURL: config.backendURL,
  withCredentials: true // if cookies/session needed
});

// Optional: interceptors for token, if storing in localstorage but its bad practice
/*
api.interceptors.request.use(req => {
  const token = getItem('token');
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});
*/
export default api;
