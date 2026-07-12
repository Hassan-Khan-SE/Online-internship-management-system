const express = require('express');
const router = express.Router();

const {
  generateStudentReport,
  generateCompanyReport,
  generateInternshipReport,
  generateAttendanceReport,
} = require('../controllers/reportController');

const { protect, authorize } = require('../middleware/auth');

router.get('/students', protect, authorize('admin', 'university'), generateStudentReport);
router.get('/companies', protect, authorize('admin'), generateCompanyReport);
router.get('/internships', protect, authorize('admin'), generateInternshipReport);
router.get('/attendance/:applicationId', protect, authorize('admin', 'university', 'company'), generateAttendanceReport);

module.exports = router;
