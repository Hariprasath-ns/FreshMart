import axios from 'axios';

const API_BASE_URL = 'http://localhost:8082';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Attach JWT token to every request if available
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('authToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// ─── Auth Service ───────────────────────────────────────────────────────────

export const signup = async (name, email, password) => {
    const response = await api.post('/api/auth/signup', { name, email, password });
    return response.data;
};

export const login = async (email, password) => {
    const response = await api.post('/api/auth/login', { email, password });
    const { token, user } = response.data;
    // Store the JWT in localStorage
    localStorage.setItem('authToken', token);
    return { token, user };
};

export const getCurrentUser = async () => {
    const response = await api.get('/api/auth/me');
    return response.data;
};

export const logout = () => {
    localStorage.removeItem('authToken');
};

export const getToken = () => localStorage.getItem('authToken');

export default api;
