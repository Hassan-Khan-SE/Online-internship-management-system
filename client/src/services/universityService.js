import api from './api';

export const universityService = {
  getMyStudents: () => api.get('/university/students'),
  getPendingInternships: () => api.get('/university/internships/pending'),
  approveInternship: (id) => api.put(`/university/internships/${id}/approve`),
  getAttendance: () => api.get('/university/attendance'),
  getAnalytics: () => api.get('/university/analytics'),
};
