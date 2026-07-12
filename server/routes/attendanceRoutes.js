const express = require('express');
const router = express.Router();

const {
  checkIn,
  checkOut,
  getAttendanceHistory,
} = require('../controllers/attendanceController');

const { protect, authorize } = require('../middleware/auth');

router.post('/check-in', protect, authorize('student'), checkIn);
router.put('/check-out', protect, authorize('student'), checkOut);
router.get('/application/:applicationId', protect, getAttendanceHistory);

module.exports = router;
