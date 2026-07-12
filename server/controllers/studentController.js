const Student = require('../models/Student');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');

// Calculates a rough profile completion percentage based on filled sections
const calculateCompletion = (student) => {
  const checks = [
    student.phone,
    student.universityName,
    student.bio,
    student.education?.length > 0,
    student.skills?.length > 0,
    student.resume?.url,
    student.portfolioLinks?.github || student.portfolioLinks?.linkedin,
  ];
  const filled = checks.filter(Boolean).length;
  return Math.round((filled / checks.length) * 100);
};

// @desc    Get logged-in student's own profile
// @route   GET /api/students/me
// @access  Private (student only)
exports.getMyProfile = asyncHandler(async (req, res, next) => {
  const student = await Student.findOne({ user: req.user.id }).populate('user', 'name email avatar');
  if (!student) {
    return next(new ErrorResponse('Student profile not found', 404));
  }
  res.status(200).json({ success: true, data: student });
});

// @desc    Update logged-in student's profile
// @route   PUT /api/students/me
// @access  Private (student only)
exports.updateMyProfile = asyncHandler(async (req, res, next) => {
  let student = await Student.findOne({ user: req.user.id });
  if (!student) {
    return next(new ErrorResponse('Student profile not found', 404));
  }

  const allowedFields = [
    'universityName',
    'rollNumber',
    'phone',
    'dateOfBirth',
    'gender',
    'address',
    'bio',
    'education',
    'experience',
    'skills',
    'portfolioLinks',
  ];

  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) student[field] = req.body[field];
  });

  student.profileCompletion = calculateCompletion(student);
  await student.save();

  // Allow updating the linked user's name in the same request
  if (req.body.name) {
    await User.findByIdAndUpdate(req.user.id, { name: req.body.name });
  }

  res.status(200).json({ success: true, data: student });
});

// @desc    Upload resume (PDF)
// @route   POST /api/students/me/resume
// @access  Private (student only)
exports.uploadResume = asyncHandler(async (req, res, next) => {
  if (!req.file) {
    return next(new ErrorResponse('Please upload a PDF file', 400));
  }

  const student = await Student.findOne({ user: req.user.id });
  if (!student) {
    return next(new ErrorResponse('Student profile not found', 404));
  }

  student.resume = {
    url: `/uploads/resumes/${req.file.filename}`,
    uploadedAt: Date.now(),
  };
  student.profileCompletion = calculateCompletion(student);
  await student.save();

  res.status(200).json({ success: true, data: student.resume });
});

// @desc    Upload profile picture
// @route   POST /api/students/me/avatar
// @access  Private (student only)
exports.uploadAvatar = asyncHandler(async (req, res, next) => {
  if (!req.file) {
    return next(new ErrorResponse('Please upload an image file', 400));
  }

  const avatarUrl = `/uploads/avatars/${req.file.filename}`;
  const user = await User.findByIdAndUpdate(req.user.id, { avatar: avatarUrl }, { new: true });

  res.status(200).json({ success: true, data: { avatar: user.avatar } });
});

// @desc    Get a student's public profile by id (for companies reviewing applicants)
// @route   GET /api/students/:id
// @access  Private (company, admin, university)
exports.getStudentById = asyncHandler(async (req, res, next) => {
  const student = await Student.findById(req.params.id).populate('user', 'name email avatar');
  if (!student) {
    return next(new ErrorResponse('Student not found', 404));
  }
  res.status(200).json({ success: true, data: student });
});
