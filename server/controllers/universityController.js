const Student = require('../models/Student');
const Internship = require('../models/Internship');
const Application = require('../models/Application');
const Attendance = require('../models/Attendance');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Get all students linked to the logged-in university coordinator
// @route   GET /api/university/students
// @access  Private (university only)
exports.getMyStudents = asyncHandler(async (req, res, next) => {
  const students = await Student.find({ university: req.user._id }).populate(
    'user',
    'name email avatar isActive'
  );
  res.status(200).json({ success: true, count: students.length, data: students });
});

// @desc    Get internships pending university approval
// @route   GET /api/university/internships/pending
// @access  Private (university only)
exports.getPendingInternships = asyncHandler(async (req, res, next) => {
  const internships = await Internship.find({ isApprovedByUniversity: false })
    .populate('company', 'companyName')
    .populate('category', 'name');
  res.status(200).json({ success: true, count: internships.length, data: internships });
});

// @desc    Approve an internship on behalf of the university
// @route   PUT /api/university/internships/:id/approve
// @access  Private (university only)
exports.approveInternship = asyncHandler(async (req, res, next) => {
  const internship = await Internship.findByIdAndUpdate(
    req.params.id,
    { isApprovedByUniversity: true },
    { new: true }
  );
  if (!internship) {
    return next(new ErrorResponse('Internship not found', 404));
  }
  res.status(200).json({ success: true, data: internship });
});

// @desc    Monitor attendance for all of this university's students
// @route   GET /api/university/attendance
// @access  Private (university only)
exports.monitorAttendance = asyncHandler(async (req, res, next) => {
  const students = await Student.find({ university: req.user._id }).select('_id');
  const studentIds = students.map((s) => s._id);

  const records = await Attendance.find({ student: { $in: studentIds } })
    .populate({ path: 'student', populate: { path: 'user', select: 'name' } })
    .sort({ date: -1 })
    .limit(200);

  res.status(200).json({ success: true, count: records.length, data: records });
});

// @desc    Performance analytics across this university's students
// @route   GET /api/university/analytics
// @access  Private (university only)
exports.getPerformanceAnalytics = asyncHandler(async (req, res, next) => {
  const students = await Student.find({ university: req.user._id }).select('_id');
  const studentIds = students.map((s) => s._id);

  const [totalStudents, totalApplications, activeInternships, completedInternships] = await Promise.all([
    students.length,
    Application.countDocuments({ student: { $in: studentIds } }),
    Application.countDocuments({ student: { $in: studentIds }, status: 'accepted' }),
    Application.countDocuments({ student: { $in: studentIds }, status: 'completed' }),
  ]);

  res.status(200).json({
    success: true,
    data: { totalStudents, totalApplications, activeInternships, completedInternships },
  });
});
