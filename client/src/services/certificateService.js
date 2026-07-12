import api from './api';

export const certificateService = {
  issue: (applicationId) => api.post('/certificates', { applicationId }),
  getMine: () => api.get('/certificates/my-certificates'),
  verify: (certificateNumber) => api.get(`/certificates/verify/${certificateNumber}`),
};
