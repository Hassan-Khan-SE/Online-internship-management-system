const express = require('express');
const router = express.Router();

const {
  getMyStudents,
  getPendingInternships,
  approveInternship,
  monitorAttendance,
  getPerformanceAnalytics,
} = require('../controllers/universityController');

const { protect, authorize } = require('../middleware/auth');

router.use(protect, authorize('university'));

router.get('/students', getMyStudents);
router.get('/internships/pending', getPendingInternships);
router.put('/internships/:id/approve', approveInternship);
router.get('/attendance', monitorAttendance);
router.get('/analytics', getPerformanceAnalytics);

module.exports = router;
