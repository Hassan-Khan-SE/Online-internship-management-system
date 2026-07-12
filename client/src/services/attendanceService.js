import api from './api';

export const attendanceService = {
  checkIn: (applicationId) => api.post('/attendance/check-in', { applicationId }),
  checkOut: (applicationId) => api.put('/attendance/check-out', { applicationId }),
  getHistory: (applicationId) => api.get(`/attendance/application/${applicationId}`),
};
