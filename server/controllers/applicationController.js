const Application = require('../models/Application');
const Internship = require('../models/Internship');
const Student = require('../models/Student');
const Notification = require('../models/Notification');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Apply to an internship
// @route   POST /api/applications
// @access  Private (student only)
exports.applyToInternship = asyncHandler(async (req, res, next) => {
  const { internshipId, coverLetter } = req.body;

  const student = await Student.findOne({ user: req.user.id });
  if (!student) {
    return next(new ErrorResponse('Student profile not found', 404));
  }
  if (!student.resume?.url) {
    return next(new ErrorResponse('Please upload your resume before applying', 400));
  }

  const internship = await Internship.findById(internshipId);
  if (!internship || internship.status !== 'active') {
    return next(new ErrorResponse('This internship is not accepting applications', 400));
  }

  const alreadyApplied = await Application.findOne({ student: student._id, internship: internshipId });
  if (alreadyApplied) {
    return next(new ErrorResponse('You have already applied to this internship', 400));
  }

  const application = await Application.create({
    student: student._id,
    internship: internshipId,
    company: internship.company,
    coverLetter,
    resumeUsed: student.resume.url,
    statusHistory: [{ status: 'applied', note: 'Application submitted' }],
  });

  internship.applicantsCount += 1;
  await internship.save();

  res.status(201).json({ success: true, data: application });
});

// @desc    Get logged-in student's own applications
// @route   GET /api/applications/my
// @access  Private (student only)
exports.getMyApplications = asyncHandler(async (req, res, next) => {
  const student = await Student.findOne({ user: req.user.id });
  if (!student) {
    return next(new ErrorResponse('Student profile not found', 404));
  }

  const applications = await Application.find({ student: student._id })
    .populate({
      path: 'internship',
      select: 'title workMode location duration stipend applicationDeadline',
      populate: { path: 'company', select: 'companyName logo' },
    })
    .sort('-createdAt');

  res.status(200).json({ success: true, count: applications.length, data: applications });
});

// @desc    Get applicants for a specific internship (company view)
// @route   GET /api/applications/internship/:internshipId
// @access  Private (company only, must own the internship)
exports.getApplicantsForInternship = asyncHandler(async (req, res, next) => {
  const internship = await Internship.findById(req.params.internshipId);
  if (!internship) {
    return next(new ErrorResponse('Internship not found', 404));
  }

  const applications = await Application.find({ internship: req.params.internshipId })
    .populate({ path: 'student', populate: { path: 'user', select: 'name email avatar' } })
    .sort('-createdAt');

  res.status(200).json({ success: true, count: applications.length, data: applications });
});

// @desc    Update an application's status (shortlist/accept/reject)
// @route   PUT /api/applications/:id/status
// @access  Private (company only)
exports.updateApplicationStatus = asyncHandler(async (req, res, next) => {
  const { status, note } = req.body;
  const validStatuses = ['shortlisted', 'accepted', 'rejected', 'completed'];

  if (!validStatuses.includes(status)) {
    return next(new ErrorResponse('Invalid status value', 400));
  }

  const application = await Application.findById(req.params.id).populate('internship', 'title');
  if (!application) {
    return next(new ErrorResponse('Application not found', 404));
  }

  application.status = status;
  application.statusHistory.push({ status, note });
  await application.save();

  // Notify the student of the status change
  const studentDoc = await Student.findById(application.student);
  if (studentDoc) {
    await Notification.create({
      recipient: studentDoc.user,
      type: 'application_status',
      title: 'Application status updated',
      message: `Your application for "${application.internship.title}" is now ${status}.`,
      relatedId: application._id,
    });
  }

  res.status(200).json({ success: true, data: application });
});

// @desc    Withdraw an application
// @route   PUT /api/applications/:id/withdraw
// @access  Private (student only, must own the application)
exports.withdrawApplication = asyncHandler(async (req, res, next) => {
  const student = await Student.findOne({ user: req.user.id });
  const application = await Application.findById(req.params.id);

  if (!application) {
    return next(new ErrorResponse('Application not found', 404));
  }
  if (String(application.student) !== String(student._id)) {
    return next(new ErrorResponse('Not authorized to withdraw this application', 403));
  }

  application.status = 'withdrawn';
  application.statusHistory.push({ status: 'withdrawn' });
  await application.save();

  res.status(200).json({ success: true, data: application });
});
