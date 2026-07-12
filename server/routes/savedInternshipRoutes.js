const express = require('express');
const router = express.Router();
const {
  saveInternship,
  unsaveInternship,
  getMySavedInternships,
} = require('../controllers/savedInternshipController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, authorize('student'), saveInternship);
router.get('/', protect, authorize('student'), getMySavedInternships);
router.delete('/:internshipId', protect, authorize('student'), unsaveInternship);

module.exports = router;
