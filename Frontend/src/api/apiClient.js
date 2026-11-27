import axios from 'axios';

const backendUrl = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080').replace(/\/+$/, '');

const apiClient = axios.create({
  baseURL: `${backendUrl}/api/v1`,
  timeout: 10000,
});

apiClient.interceptors.request.use((config) => {
  let token;
  try {
    token = JSON.parse(localStorage.getItem('authState') || 'null')?.token;
  } catch {
    localStorage.removeItem('authState');
  }

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authState');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject({
      original: error,
      message:
        error.response?.data?.message ||
        error.message ||
        'Unexpected error',
    });
  }
);

export { apiClient };
export default apiClient;

