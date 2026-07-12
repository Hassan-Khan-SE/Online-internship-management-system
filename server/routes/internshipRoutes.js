const express = require('express');
const router = express.Router();
const {
  getInternships,
  getInternship,
  createInternship,
  updateInternship,
  deleteInternship,
  getMyInternships,
} = require('../controllers/internshipController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', getInternships);
router.get('/my/listings', protect, authorize('company'), getMyInternships);
router.get('/:id', getInternship);
router.post('/', protect, authorize('company'), createInternship);
router.put('/:id', protect, authorize('company', 'admin'), updateInternship);
router.delete('/:id', protect, authorize('company', 'admin'), deleteInternship);

module.exports = router;
