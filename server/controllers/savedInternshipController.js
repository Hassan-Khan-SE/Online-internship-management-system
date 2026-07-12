const SavedInternship = require('../models/SavedInternship');
const Student = require('../models/Student');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Save (bookmark) an internship
// @route   POST /api/saved-internships
// @access  Private (student only)
exports.saveInternship = asyncHandler(async (req, res, next) => {
  const student = await Student.findOne({ user: req.user.id });
  const { internshipId } = req.body;

  const existing = await SavedInternship.findOne({ student: student._id, internship: internshipId });
  if (existing) {
    return next(new ErrorResponse('Internship already saved', 400));
  }

  const saved = await SavedInternship.create({ student: student._id, internship: internshipId });
  res.status(201).json({ success: true, data: saved });
});

// @desc    Unsave an internship
// @route   DELETE /api/saved-internships/:internshipId
// @access  Private (student only)
exports.unsaveInternship = asyncHandler(async (req, res, next) => {
  const student = await Student.findOne({ user: req.user.id });
  await SavedInternship.findOneAndDelete({ student: student._id, internship: req.params.internshipId });
  res.status(200).json({ success: true, data: {} });
});

// @desc    Get logged-in student's saved internships
// @route   GET /api/saved-internships
// @access  Private (student only)
exports.getMySavedInternships = asyncHandler(async (req, res) => {
  const student = await Student.findOne({ user: req.user.id });
  const saved = await SavedInternship.find({ student: student._id }).populate({
    path: 'internship',
    populate: { path: 'company', select: 'companyName logo' },
  });
  res.status(200).json({ success: true, count: saved.length, data: saved });
});
