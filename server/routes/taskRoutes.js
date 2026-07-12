const express = require('express');
const router = express.Router();

const {
  createTask,
  getTasksForApplication,
  submitTask,
  reviewTask,
} = require('../controllers/taskController');

const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, authorize('company'), createTask);
router.get('/application/:applicationId', protect, getTasksForApplication);
router.put('/:id/submit', protect, authorize('student'), submitTask);
router.put('/:id/review', protect, authorize('company'), reviewTask);

module.exports = router;
