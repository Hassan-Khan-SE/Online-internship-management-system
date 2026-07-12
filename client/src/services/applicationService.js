import api from './api';

export const applicationService = {
  apply: (internshipId, coverLetter) => api.post('/applications', { internshipId, coverLetter }),
  getMyApplications: () => api.get('/applications/my'),
  getApplicantsForInternship: (internshipId) => api.get(`/applications/internship/${internshipId}`),
  updateStatus: (id, status, note) => api.put(`/applications/${id}/status`, { status, note }),
  withdraw: (id) => api.put(`/applications/${id}/withdraw`),
};
