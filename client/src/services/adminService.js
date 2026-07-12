import api from './api';

export const adminService = {
  getAnalytics: () => api.get('/admin/analytics'),
  getUsers: (params) => api.get('/admin/users', { params }),
  updateUserStatus: (id, isActive) => api.put(`/admin/users/${id}/status`, { isActive }),
  getPendingCompanies: () => api.get('/admin/companies/pending'),
  verifyCompany: (id) => api.put(`/admin/companies/${id}/verify`),
  getAllInternships: () => api.get('/admin/internships'),
  updateInternshipStatus: (id, status) => api.put(`/admin/internships/${id}/status`, { status }),
};
