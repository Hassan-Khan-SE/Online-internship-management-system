const User = require('../models/User');
const Student = require('../models/Student');
const Company = require('../models/Company');
const Internship = require('../models/Internship');
const Application = require('../models/Application');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Get dashboard-wide analytics for the admin
// @route   GET /api/admin/analytics
// @access  Private (admin only)
exports.getAnalytics = asyncHandler(async (req, res, next) => {
  const [totalStudents, totalCompanies, totalApplications, activeInternships, pendingVerifications] =
    await Promise.all([
      User.countDocuments({ role: 'student' }),
      User.countDocuments({ role: 'company' }),
      Application.countDocuments(),
      Internship.countDocuments({ status: 'active' }),
      Company.countDocuments({ isVerified: false }),
    ]);

  res.status(200).json({
    success: true,
    data: {
      totalStudents,
      totalCompanies,
      totalApplications,
      activeInternships,
      pendingVerifications,
    },
  });
});

// @desc    Get all users with optional role filter
// @route   GET /api/admin/users
// @access  Private (admin only)
exports.getUsers = asyncHandler(async (req, res, next) => {
  const { role, page = 1, limit = 20 } = req.query;
  const query = role ? { role } : {};
  const skip = (Number(page) - 1) * Number(limit);

  const [users, total] = await Promise.all([
    User.find(query).select('-password').sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    User.countDocuments(query),
  ]);

  res.status(200).json({
    success: true,
    count: users.length,
    total,
    page: Number(page),
    totalPages: Math.ceil(total / Number(limit)),
    data: users,
  });
});

// @desc    Activate or deactivate a user account
// @route   PUT /api/admin/users/:id/status
// @access  Private (admin only)
exports.updateUserStatus = asyncHandler(async (req, res, next) => {
  const { isActive } = req.body;

  const user = await User.findByIdAndUpdate(req.params.id, { isActive }, { new: true }).select('-password');
  if (!user) {
    return next(new ErrorResponse('User not found', 404));
  }

  res.status(200).json({ success: true, data: user });
});

// @desc    Get all companies pending verification
// @route   GET /api/admin/companies/pending
// @access  Private (admin only)
exports.getPendingCompanies = asyncHandler(async (req, res, next) => {
  const companies = await Company.find({ isVerified: false }).populate('user', 'name email createdAt');
  res.status(200).json({ success: true, count: companies.length, data: companies });
});

// @desc    Verify (approve) a company so it can post internships
// @route   PUT /api/admin/companies/:id/verify
// @access  Private (admin only)
exports.verifyCompany = asyncHandler(async (req, res, next) => {
  const company = await Company.findByIdAndUpdate(
    req.params.id,
    { isVerified: true, verifiedAt: Date.now() },
    { new: true }
  );
  if (!company) {
    return next(new ErrorResponse('Company not found', 404));
  }

  res.status(200).json({ success: true, data: company });
});

// @desc    Get all contact/support messages (placeholder for landing page contact form)
// @route   GET /api/admin/categories
// @access  Private (admin only)
exports.getAllInternshipsAdmin = asyncHandler(async (req, res, next) => {
  const internships = await Internship.find()
    .populate('company', 'companyName')
    .populate('category', 'name')
    .sort({ createdAt: -1 });

  res.status(200).json({ success: true, count: internships.length, data: internships });
});

// @desc    Admin force-updates an internship's status (e.g. close/expire/remove a listing)
// @route   PUT /api/admin/internships/:id/status
// @access  Private (admin only)
exports.updateInternshipStatusAdmin = asyncHandler(async (req, res, next) => {
  const { status } = req.body;
  const internship = await Internship.findByIdAndUpdate(req.params.id, { status }, { new: true });
  if (!internship) {
    return next(new ErrorResponse('Internship not found', 404));
  }
  res.status(200).json({ success: true, data: internship });
});
