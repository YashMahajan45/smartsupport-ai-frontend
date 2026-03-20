import axios from 'axios';

const BASE_URL = 'http://localhost:8080';

// Create axios instance
const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Automatically add JWT token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Auth APIs
export const registerUser = (data) => 
    api.post('/api/auth/register', data);

export const loginUser = (data) => 
    api.post('/api/auth/login', data);

// Chat APIs
export const sendMessage = (data) => 
    api.post('/api/chat/send', data);

export const getChatHistory = (sessionId) => 
    api.get(`/api/chat/history/${sessionId}`);