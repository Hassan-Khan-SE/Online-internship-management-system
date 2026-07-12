const express = require('express');
const router = express.Router();
const {
  getMyProfile,
  updateMyProfile,
  uploadLogo,
  getCompanies,
  getCompanyById,
  verifyCompany,
} = require('../controllers/companyController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', getCompanies);
router.get('/me', protect, authorize('company'), getMyProfile);
router.put('/me', protect, authorize('company'), updateMyProfile);
router.post('/me/logo', protect, authorize('company'), upload.single('logo'), uploadLogo);
router.put('/:id/verify', protect, authorize('admin'), verifyCompany);
router.get('/:id', getCompanyById);

module.exports = router;
