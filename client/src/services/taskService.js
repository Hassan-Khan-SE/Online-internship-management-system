import api from './api';

export const taskService = {
  create: (data) => api.post('/tasks', data),
  getForApplication: (applicationId) => api.get(`/tasks/application/${applicationId}`),
  submit: (id, data) => api.put(`/tasks/${id}/submit`, data),
  review: (id, data) => api.put(`/tasks/${id}/review`, data),
};
