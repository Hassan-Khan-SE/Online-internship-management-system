const express = require('express');
const router = express.Router();

const {
  issueCertificate,
  getMyCertificates,
  verifyCertificate,
} = require('../controllers/certificateController');

const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, authorize('company'), issueCertificate);
router.get('/my-certificates', protect, authorize('student'), getMyCertificates);
router.get('/verify/:certificateNumber', verifyCertificate);

module.exports = router;
