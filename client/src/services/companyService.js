import api from './api';

export const companyService = {
  getAll: () => api.get('/companies'),
  getById: (id) => api.get(`/companies/${id}`),
  getMyProfile: () => api.get('/companies/me'),
  updateMyProfile: (data) => api.put('/companies/me', data),
};
