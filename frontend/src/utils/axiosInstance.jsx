import axios from 'axios';

const axiosInstance = axios.create({ baseURL: 'http://localhost:5101' });
axiosInstance.interceptors.request.use(config => {
  // Example: Add an Authorization header if needed
  // const token = localStorage.getItem('token');
  // if (token) {
  //   config.headers.Authorization = `Bearer ${token}`;
  // }
  return config;
}, error => {
  return Promise.reject(error);
});
axiosInstance.interceptors.response.use(response => response, error => {
  // Example: Global error handling (e.g., redirect on 401)
  // if (error.response && error.response.status === 401) {
  //   console.error("Unauthorized request.");
  // }
  return Promise.reject(error);
});

export default axiosInstance;