import axios from 'axios';

const API_BASE_URL = 'https://localhost:7175/api';

export const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
    'Content-Type': 'application/json',
  },
});