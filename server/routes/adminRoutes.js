const express = require('express');
const router = express.Router();

const {
  getAnalytics,
  getUsers,
  updateUserStatus,
  getPendingCompanies,
  verifyCompany,
  getAllInternshipsAdmin,
  updateInternshipStatusAdmin,
} = require('../controllers/adminController');

const { protect, authorize } = require('../middleware/auth');

router.use(protect, authorize('admin')); // every route below requires admin role

router.get('/analytics', getAnalytics);
router.get('/users', getUsers);
router.put('/users/:id/status', updateUserStatus);
router.get('/companies/pending', getPendingCompanies);
router.put('/companies/:id/verify', verifyCompany);
router.get('/internships', getAllInternshipsAdmin);
router.put('/internships/:id/status', updateInternshipStatusAdmin);

module.exports = router;
