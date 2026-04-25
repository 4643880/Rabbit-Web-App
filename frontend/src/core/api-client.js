import config from '../config/env.config.js';
import axios from 'axios';
import { getItem, setItem } from '../utils/storage.js';
import { STORAGE_KEYS } from './storage-keys.js';

const api = axios.create({
  baseURL: config.backendURL,
  withCredentials: true // if cookies/session needed
});

api.interceptors.request.use(req => {
  // tttt
  setItem(
    STORAGE_KEYS.TOKEN,
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OGViNTZkMjIwMjAxMzI4NTY1NDg3NzgiLCJuYW1lIjoiQWl6YXogKEFkbWluIFVzZXIpIiwiZW1haWwiOiJkZXZAZXhhbXBsZS5jb20iLCJpYXQiOjE3NzcxMjczMTAsImV4cCI6MTc3NzIxMzcxMH0.goXmSiwaRo-OpOurvkJa_KlREI11SnvHdwUPPwMb_X4'
  );
  const token = getItem(STORAGE_KEYS.TOKEN);

  // console.log/("TOKEN:", token);
  // console.log("HEADERS:", req.headers);

  if (token && token !== 'undefined' && token !== 'null') {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

export default api;

/*
import axios from 'axios';
import config from '../config/env.config.js';
import { getItem, setItem, removeItem } from '../utils/storage.js';
import { STORAGE_KEYS } from './storage-keys.js';

let isRefreshing = false;
let refreshSubscribers = [];

// Helper: notify all waiting requests once token refresh completes
const onRefreshed = (newToken) => {
  refreshSubscribers.forEach((callback) => callback(newToken));
  refreshSubscribers = [];
};

const subscribeTokenRefresh = (callback) => {
  refreshSubscribers.push(callback);
};

// ✅ Create Axios instance
const api = axios.create({
  baseURL: config.backendURL,
  withCredentials: true, // only if you use cookies
});

// ✅ Request interceptor: attach access token
api.interceptors.request.use(
  (req) => {
    const token = getItem(STORAGE_KEYS.TOKEN);
    if (token) {
      req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
  },
  (error) => Promise.reject(error)
);

// ✅ Response interceptor: refresh token flow
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If token expired and request not retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      // Prevent multiple refresh calls
      if (isRefreshing) {
        return new Promise((resolve) => {
          subscribeTokenRefresh((newToken) => {
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
            resolve(api(originalRequest));
          });
        });
      }

      isRefreshing = true;

      try {
        const refreshToken = getItem(STORAGE_KEYS.REFRESH_TOKEN);

        if (!refreshToken) {
          removeItem(STORAGE_KEYS.TOKEN);
          removeItem(STORAGE_KEYS.REFRESH_TOKEN);
          window.location.href = '/login';
          return Promise.reject(error);
        }

        // 🔁 Call validate-access-token endpoint
        const res = await axios.post(
          `${config.backendURL}/users/validate-access-token`,
          { refreshToken }
        );

        const newAccessToken = res.data?.data?.accessToken;
        const newRefreshToken = res.data?.data?.refreshToken;

        // Save new tokens
        if (newAccessToken) setItem(STORAGE_KEYS.TOKEN, newAccessToken);
        if (newRefreshToken) setItem(STORAGE_KEYS.REFRESH_TOKEN, newRefreshToken);

        // Update default header
        api.defaults.headers.common['Authorization'] = `Bearer ${newAccessToken}`;
        onRefreshed(newAccessToken);

        // Retry the failed request
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        console.error('Token refresh failed:', refreshError);
        removeItem(STORAGE_KEYS.TOKEN);
        removeItem(STORAGE_KEYS.REFRESH_TOKEN);
        window.location.href = '/login';
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default api;

*/
