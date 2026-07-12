import api from './api';

export const savedInternshipService = {
  save: (internshipId) => api.post('/saved-internships', { internshipId }),
  unsave: (internshipId) => api.delete(`/saved-internships/${internshipId}`),
  getMine: () => api.get('/saved-internships'),
};
