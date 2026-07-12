const Company = require('../models/Company');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Get logged-in company's own profile
// @route   GET /api/companies/me
// @access  Private (company only)
exports.getMyProfile = asyncHandler(async (req, res, next) => {
  const company = await Company.findOne({ user: req.user.id }).populate('user', 'name email avatar');
  if (!company) {
    return next(new ErrorResponse('Company profile not found', 404));
  }
  res.status(200).json({ success: true, data: company });
});

// @desc    Update logged-in company's profile
// @route   PUT /api/companies/me
// @access  Private (company only)
exports.updateMyProfile = asyncHandler(async (req, res, next) => {
  const allowedFields = [
    'companyName',
    'website',
    'industry',
    'companySize',
    'description',
    'address',
    'phone',
    'socialLinks',
  ];

  const updates = {};
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  });

  const company = await Company.findOneAndUpdate({ user: req.user.id }, updates, {
    new: true,
    runValidators: true,
  });

  if (!company) {
    return next(new ErrorResponse('Company profile not found', 404));
  }

  res.status(200).json({ success: true, data: company });
});

// @desc    Upload company logo
// @route   POST /api/companies/me/logo
// @access  Private (company only)
exports.uploadLogo = asyncHandler(async (req, res, next) => {
  if (!req.file) {
    return next(new ErrorResponse('Please upload an image file', 400));
  }

  const logoUrl = `/uploads/logos/${req.file.filename}`;
  const company = await Company.findOneAndUpdate(
    { user: req.user.id },
    { logo: logoUrl },
    { new: true }
  );

  res.status(200).json({ success: true, data: { logo: company.logo } });
});

// @desc    Get all companies (public directory)
// @route   GET /api/companies
// @access  Public
exports.getCompanies = asyncHandler(async (req, res) => {
  const companies = await Company.find({ isVerified: true }).select(
    'companyName logo industry companySize address'
  );
  res.status(200).json({ success: true, count: companies.length, data: companies });
});

// @desc    Get single company's public profile
// @route   GET /api/companies/:id
// @access  Public
exports.getCompanyById = asyncHandler(async (req, res, next) => {
  const company = await Company.findById(req.params.id);
  if (!company) {
    return next(new ErrorResponse('Company not found', 404));
  }
  res.status(200).json({ success: true, data: company });
});

// @desc    Verify a company (admin action)
// @route   PUT /api/companies/:id/verify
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
