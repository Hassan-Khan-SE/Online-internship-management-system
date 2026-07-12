import api from './api';

export const internshipService = {
  getAll: (params) => api.get('/internships', { params }),
  getById: (id) => api.get(`/internships/${id}`),
  create: (data) => api.post('/internships', data),
  update: (id, data) => api.put(`/internships/${id}`, data),
  remove: (id) => api.delete(`/internships/${id}`),
  getMine: () => api.get('/internships/my/listings'),
};

export const categoryService = {
  getAll: () => api.get('/categories'),
};
