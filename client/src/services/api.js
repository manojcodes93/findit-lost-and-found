
import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000'
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export const login = async (email, password) => {
    const response = await api.post('/api/auth/login', {
        email,
        password
    });
    return response.data;
};

export const register = async (name, email, password) => {
    const response = await api.post('/api/auth/register', {
        name,
        email,
        password
    });
    return response.data;
};

export const getItems = (filters) =>
    api.get('/api/items', { params: filters }).then(res => res.data);

export const getItemById = (id) =>
    api.get(`/api/items/${id}`).then(res => res.data);

// Create item with image upload support
export const createItem = (itemData) =>
    api.post('/api/items', itemData).then(res => res.data);

export const updateItem = (id, itemData) =>
    api.put(`/api/items/${id}`, itemData).then(res => res.data);

export const deleteItem = (id) =>
    api.delete(`/api/items/${id}`).then(res => res.data);

export const submitClaim = (itemId, contactDetails) =>
    api.post('/api/claims', {
        itemId,
        ...contactDetails
    }).then(res => res.data);

export const getMyClaims = () =>
    api.get('/api/claims/my').then(res => res.data);

export const getReceivedClaims = () =>
    api.get('/api/claims/received').then(res => res.data);

export const updateClaimStatus = (claimId, status) =>
    api.patch(`/api/claims/${claimId}/status`, { status })
        .then(res => res.data);


export const getMe = () =>
    api.get('/api/auth/me').then(res => res.data);


export default api;