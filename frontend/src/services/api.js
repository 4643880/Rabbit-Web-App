import config from '../config/env.config.js';
import axios from 'axios';
import { getItem } from '../utils/storage.js';

const api = axios.create({
  baseURL: config.backendURL,
  withCredentials: true // if cookies/session needed
});

api.interceptors.request.use(req => {
  const token = getItem('token');
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export default api;
