const Certificate = require('../models/Certificate');
const Application = require('../models/Application');
const Notification = require('../models/Notification');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');

// Generates a human-readable, sequential-looking certificate number
const generateCertificateNumber = () => {
  const year = new Date().getFullYear();
  const random = Math.floor(100000 + Math.random() * 900000);
  return `OIMS-${year}-${random}`;
};

// @desc    Issue a certificate for a completed internship
// @route   POST /api/certificates
// @access  Private (company only)
exports.issueCertificate = asyncHandler(async (req, res, next) => {
  const { applicationId } = req.body;

  const application = await Application.findById(applicationId).populate('student');
  if (!application) {
    return next(new ErrorResponse('Application not found', 404));
  }
  if (application.status !== 'completed') {
    return next(new ErrorResponse('Application must be marked completed before issuing a certificate', 400));
  }

  const existing = await Certificate.findOne({ application: applicationId });
  if (existing) {
    return next(new ErrorResponse('A certificate has already been issued for this application', 400));
  }

  const certificate = await Certificate.create({
    application: applicationId,
    student: application.student._id,
    company: application.company,
    certificateNumber: generateCertificateNumber(),
    status: 'issued',
  });

  await Notification.create({
    recipient: application.student.user,
    type: 'certificate_ready',
    title: 'Certificate issued',
    message: 'Your internship completion certificate is ready to download',
    link: '/dashboard/certificates',
    relatedId: certificate._id,
  });

  res.status(201).json({ success: true, data: certificate });
});

// @desc    Get all certificates for the logged-in student
// @route   GET /api/certificates/my-certificates
// @access  Private (student only)
exports.getMyCertificates = asyncHandler(async (req, res, next) => {
  const Student = require('../models/Student');
  const student = await Student.findOne({ user: req.user._id });

  const certificates = await Certificate.find({ student: student._id })
    .populate('company', 'companyName logo')
    .populate({ path: 'application', populate: { path: 'internship', select: 'title' } })
    .sort({ issuedDate: -1 });

  res.status(200).json({ success: true, count: certificates.length, data: certificates });
});

// @desc    Verify a certificate by its certificate number (public verification)
// @route   GET /api/certificates/verify/:certificateNumber
// @access  Public
exports.verifyCertificate = asyncHandler(async (req, res, next) => {
  const certificate = await Certificate.findOne({
    certificateNumber: req.params.certificateNumber,
    status: 'issued',
  })
    .populate('company', 'companyName')
    .populate({
      path: 'student',
      populate: { path: 'user', select: 'name' },
    });

  if (!certificate) {
    return next(new ErrorResponse('Certificate not found or not valid', 404));
  }

  res.status(200).json({ success: true, data: certificate });
});
