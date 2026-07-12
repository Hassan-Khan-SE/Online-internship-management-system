const Internship = require('../models/Internship');
const Company = require('../models/Company');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Get all internships with search/filter/pagination
// @route   GET /api/internships
// @access  Public
// Query params: keyword, category, city, workMode, page, limit
exports.getInternships = asyncHandler(async (req, res) => {
  const { keyword, category, city, workMode, page = 1, limit = 9 } = req.query;

  const query = { status: 'active' };

  if (keyword) {
    query.$text = { $search: keyword };
  }
  if (category) query.category = category;
  if (workMode) query.workMode = workMode;
  if (city) query['location.city'] = new RegExp(city, 'i');

  const skip = (Number(page) - 1) * Number(limit);

  const [internships, total] = await Promise.all([
    Internship.find(query)
      .populate('company', 'companyName logo isVerified')
      .populate('category', 'name')
      .sort('-createdAt')
      .skip(skip)
      .limit(Number(limit)),
    Internship.countDocuments(query),
  ]);

  res.status(200).json({
    success: true,
    count: internships.length,
    total,
    page: Number(page),
    totalPages: Math.ceil(total / Number(limit)),
    data: internships,
  });
});

// @desc    Get single internship by id
// @route   GET /api/internships/:id
// @access  Public
exports.getInternship = asyncHandler(async (req, res, next) => {
  const internship = await Internship.findById(req.params.id)
    .populate('company', 'companyName logo isVerified description website industry')
    .populate('category', 'name');

  if (!internship) {
    return next(new ErrorResponse('Internship not found', 404));
  }

  internship.viewsCount += 1;
  await internship.save();

  res.status(200).json({ success: true, data: internship });
});

// @desc    Create a new internship
// @route   POST /api/internships
// @access  Private (company only)
exports.createInternship = asyncHandler(async (req, res, next) => {
  const company = await Company.findOne({ user: req.user.id });
  if (!company) {
    return next(new ErrorResponse('Company profile not found', 404));
  }

  const internship = await Internship.create({ ...req.body, company: company._id });
  res.status(201).json({ success: true, data: internship });
});

// @desc    Update an internship
// @route   PUT /api/internships/:id
// @access  Private (owning company only)
exports.updateInternship = asyncHandler(async (req, res, next) => {
  const company = await Company.findOne({ user: req.user.id });
  let internship = await Internship.findById(req.params.id);

  if (!internship) {
    return next(new ErrorResponse('Internship not found', 404));
  }
  if (String(internship.company) !== String(company._id) && req.user.role !== 'admin') {
    return next(new ErrorResponse('Not authorized to update this internship', 403));
  }

  internship = await Internship.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({ success: true, data: internship });
});

// @desc    Delete an internship
// @route   DELETE /api/internships/:id
// @access  Private (owning company only)
exports.deleteInternship = asyncHandler(async (req, res, next) => {
  const company = await Company.findOne({ user: req.user.id });
  const internship = await Internship.findById(req.params.id);

  if (!internship) {
    return next(new ErrorResponse('Internship not found', 404));
  }
  if (String(internship.company) !== String(company._id) && req.user.role !== 'admin') {
    return next(new ErrorResponse('Not authorized to delete this internship', 403));
  }

  await internship.deleteOne();
  res.status(200).json({ success: true, data: {} });
});

// @desc    Get all internships posted by the logged-in company
// @route   GET /api/internships/my/listings
// @access  Private (company only)
exports.getMyInternships = asyncHandler(async (req, res, next) => {
  const company = await Company.findOne({ user: req.user.id });
  if (!company) {
    return next(new ErrorResponse('Company profile not found', 404));
  }

  const internships = await Internship.find({ company: company._id })
    .populate('category', 'name')
    .sort('-createdAt');

  res.status(200).json({ success: true, count: internships.length, data: internships });
});
