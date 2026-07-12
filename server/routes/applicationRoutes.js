const express = require('express');
const router = express.Router();
const {
  applyToInternship,
  getMyApplications,
  getApplicantsForInternship,
  updateApplicationStatus,
  withdrawApplication,
} = require('../controllers/applicationController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, authorize('student'), applyToInternship);
router.get('/my', protect, authorize('student'), getMyApplications);
router.get('/internship/:internshipId', protect, authorize('company'), getApplicantsForInternship);
router.put('/:id/status', protect, authorize('company'), updateApplicationStatus);
router.put('/:id/withdraw', protect, authorize('student'), withdrawApplication);

module.exports = router;
