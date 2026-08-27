import api from './authService';

export const getAllUsers = async () => {
    const response = await api.get('/api/admin/users');
    return response.data;
};

export const createUser = async (userData) => {
    const response = await api.post('/api/admin/users', userData);
    return response.data;
};

export const deleteUser = async (id) => {
    const response = await api.delete(`/api/admin/users/${id}`);
    return response.data;
};

// --- Product Management ---

export const createProduct = async (productData) => {
    const response = await api.post('/api/admin/products', productData);
    return response.data;
};

export const updateProduct = async (id, productData) => {
    const response = await api.put(`/api/admin/products/${id}`, productData);
    return response.data;
};

export const deleteProduct = async (id) => {
    const response = await api.delete(`/api/admin/products/${id}`);
    return response.data;
};
