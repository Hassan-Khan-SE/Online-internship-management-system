const Attendance = require('../models/Attendance');
const Application = require('../models/Application');
const Student = require('../models/Student');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');

// Normalizes a date to midnight so one record per calendar day is enforced
const startOfDay = (date = new Date()) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

// @desc    Student checks in for the day
// @route   POST /api/attendance/check-in
// @access  Private (student only)
exports.checkIn = asyncHandler(async (req, res, next) => {
  const { applicationId } = req.body;

  const student = await Student.findOne({ user: req.user._id });
  const application = await Application.findById(applicationId);
  if (!application || String(application.student) !== String(student._id)) {
    return next(new ErrorResponse('Application not found or not yours', 404));
  }
  if (application.status !== 'accepted') {
    return next(new ErrorResponse('You can only mark attendance for an active internship', 400));
  }

  const today = startOfDay();
  let record = await Attendance.findOne({ student: student._id, application: applicationId, date: today });

  if (record && record.checkIn) {
    return next(new ErrorResponse('Already checked in today', 400));
  }

  if (!record) {
    record = await Attendance.create({
      student: student._id,
      application: applicationId,
      date: today,
      checkIn: new Date(),
      status: 'present',
    });
  } else {
    record.checkIn = new Date();
    await record.save();
  }

  res.status(200).json({ success: true, data: record });
});

// @desc    Student checks out for the day
// @route   PUT /api/attendance/check-out
// @access  Private (student only)
exports.checkOut = asyncHandler(async (req, res, next) => {
  const { applicationId } = req.body;

  const student = await Student.findOne({ user: req.user._id });
  const today = startOfDay();

  const record = await Attendance.findOne({ student: student._id, application: applicationId, date: today });
  if (!record || !record.checkIn) {
    return next(new ErrorResponse('You must check in before checking out', 400));
  }
  if (record.checkOut) {
    return next(new ErrorResponse('Already checked out today', 400));
  }

  record.checkOut = new Date();
  record.hoursWorked = Number(((record.checkOut - record.checkIn) / (1000 * 60 * 60)).toFixed(2));
  await record.save();

  res.status(200).json({ success: true, data: record });
});

// @desc    Get attendance history for an application
// @route   GET /api/attendance/application/:applicationId
// @access  Private (student owner or company owner)
exports.getAttendanceHistory = asyncHandler(async (req, res, next) => {
  const records = await Attendance.find({ application: req.params.applicationId }).sort({ date: -1 });
  res.status(200).json({ success: true, count: records.length, data: records });
});
