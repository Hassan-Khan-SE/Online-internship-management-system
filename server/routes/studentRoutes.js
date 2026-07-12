const express = require('express');
const router = express.Router();
const {
  getMyProfile,
  updateMyProfile,
  uploadResume,
  uploadAvatar,
  getStudentById,
} = require('../controllers/studentController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/me', protect, authorize('student'), getMyProfile);
router.put('/me', protect, authorize('student'), updateMyProfile);
router.post('/me/resume', protect, authorize('student'), upload.single('resume'), uploadResume);
router.post('/me/avatar', protect, authorize('student'), upload.single('avatar'), uploadAvatar);
router.get('/:id', protect, authorize('company', 'admin', 'university'), getStudentById);

module.exports = router;
