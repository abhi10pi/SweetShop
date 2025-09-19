import axios from 'axios';
import type { AuthResponse, Sweet, LoginData, RegisterData, CreateSweetData } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: async (data: LoginData): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', data);
    return response.data;
  },

  register: async (data: RegisterData): Promise<AuthResponse> => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },
};

// Sweet API
export const sweetAPI = {
  getAll: async (): Promise<{ sweets: Sweet[] }> => {
    const response = await api.get('/sweets');
    return response.data;
  },

  getById: async (id: string): Promise<{ sweet: Sweet }> => {
    const response = await api.get(`/sweets/${id}`);
    return response.data;
  },

  create: async (data: CreateSweetData): Promise<{ sweet: Sweet }> => {
    const response = await api.post('/sweets', data);
    return response.data;
  },

  update: async (id: string, data: Partial<CreateSweetData>): Promise<{ sweet: Sweet }> => {
    const response = await api.put(`/sweets/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/sweets/${id}`);
  },

  search: async (query: string, category?: string, minPrice?: number, maxPrice?: number): Promise<{ sweets: Sweet[] }> => {
    const params = new URLSearchParams();
    if (query) params.append('q', query);
    if (category) params.append('category', category);
    if (minPrice) params.append('minPrice', minPrice.toString());
    if (maxPrice) params.append('maxPrice', maxPrice.toString());
    
    const response = await api.get(`/sweets/search?${params}`);
    return response.data;
  },

  purchase: async (id: string, quantity: number): Promise<{ sweet: Sweet }> => {
    const response = await api.post(`/sweets/${id}/purchase`, { quantity });
    return response.data;
  },

  restock: async (id: string, quantity: number): Promise<{ sweet: Sweet }> => {
    const response = await api.post(`/sweets/${id}/restock`, { quantity });
    return response.data;
  },
};

export default api;