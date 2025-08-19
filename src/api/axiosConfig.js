import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'https://snehil-secure-api.onrender.com/api', // Your backend URL
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;