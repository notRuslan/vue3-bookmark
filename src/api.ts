import axios from 'axios';

export const API_BASE = 'http://localhost:3000/api';
export const API_ROUTES = {
  profile: `${API_BASE}/profile`,
  categories: `${API_BASE}/categories`,
};

export const http = axios.create({
  baseURL: 'http://localhost:3000/api/',
  timeout: 10000,
});
