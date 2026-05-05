import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  withCredentials: true,
});

let sessionExpiredHandler = () => {};

export function setSessionExpiredHandler(fn) {
  sessionExpiredHandler = fn;
}

API.interceptors.response.use(
  (r) => r,
  (err) => {
    const status = err.response?.status;
    const url = err.config?.url || '';
    if (status === 401) {
      const skip =
        url.includes('/auth/login') ||
        url.includes('/auth/register') ||
        url.includes('/auth/me');
      if (!skip) sessionExpiredHandler();
    }
    return Promise.reject(err);
  }
);

export default API;
