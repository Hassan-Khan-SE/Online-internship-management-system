const Task = require('../models/Task');
const Application = require('../models/Application');
const Company = require('../models/Company');
const Student = require('../models/Student');
const Notification = require('../models/Notification');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Assign a new task to an intern
// @route   POST /api/tasks
// @access  Private (company only)
exports.createTask = asyncHandler(async (req, res, next) => {
  const { applicationId, title, description, dueDate } = req.body;

  const application = await Application.findById(applicationId).populate('student');
  if (!application) {
    return next(new ErrorResponse('Application not found', 404));
  }
  if (application.status !== 'accepted') {
    return next(new ErrorResponse('Tasks can only be assigned to accepted interns', 400));
  }

  const task = await Task.create({
    application: applicationId,
    assignedBy: req.user._id,
    title,
    description,
    dueDate,
  });

  await Notification.create({
    recipient: application.student.user,
    type: 'task_assigned',
    title: 'New task assigned',
    message: `You have a new task: "${title}"`,
    link: '/dashboard/tasks',
    relatedId: task._id,
  });

  res.status(201).json({ success: true, data: task });
});

// @desc    Get all tasks for a given application (intern's task list)
// @route   GET /api/tasks/application/:applicationId
// @access  Private (student owner or company owner)
exports.getTasksForApplication = asyncHandler(async (req, res, next) => {
  const tasks = await Task.find({ application: req.params.applicationId }).sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: tasks.length, data: tasks });
});

// @desc    Student submits work for a task
// @route   PUT /api/tasks/:id/submit
// @access  Private (student only)
exports.submitTask = asyncHandler(async (req, res, next) => {
  const { text, files } = req.body;

  const task = await Task.findById(req.params.id).populate({
    path: 'application',
    populate: { path: 'student' },
  });
  if (!task) {
    return next(new ErrorResponse('Task not found', 404));
  }

  const student = await Student.findOne({ user: req.user._id });
  if (String(task.application.student._id) !== String(student._id)) {
    return next(new ErrorResponse('Not authorized to submit this task', 403));
  }

  task.submission = { text, files: files || [], submittedAt: Date.now() };
  task.status = 'submitted';
  await task.save();

  res.status(200).json({ success: true, data: task });
});

// @desc    Company reviews a submitted task (approve / request revision + rating)
// @route   PUT /api/tasks/:id/review
// @access  Private (company only)
exports.reviewTask = asyncHandler(async (req, res, next) => {
  const { status, feedback, rating } = req.body; // status: 'approved' | 'needs_revision'

  const task = await Task.findById(req.params.id).populate({
    path: 'application',
    populate: { path: 'student' },
  });
  if (!task) {
    return next(new ErrorResponse('Task not found', 404));
  }

  task.status = status;
  task.feedback = feedback;
  if (rating) task.rating = rating;
  await task.save();

  await Notification.create({
    recipient: task.application.student.user,
    type: 'task_feedback',
    title: 'Task reviewed',
    message: `Your task "${task.title}" was ${status === 'approved' ? 'approved' : 'sent back for revision'}`,
    link: '/dashboard/tasks',
    relatedId: task._id,
  });

  res.status(200).json({ success: true, data: task });
});
