import axios from 'axios';
import { BASE_URL } from '../config/api';
import { getToken } from '../utils/storage';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
});

api.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function getPayload(res) {
  return res.data?.data;
}

export function getErrorMessage(error) {
  const data = error.response?.data;
  if (!data) {
    return 'Could not reach the server. Check your API URL.';
  }
  if (typeof data.message === 'string') {
    return data.message;
  }
  if (data.error && typeof data.error === 'string') {
    return data.error;
  }
  return 'Something went wrong. Please try again.';
}

export default api;
