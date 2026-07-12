const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');

const Report = require('../models/Report');
const Student = require('../models/Student');
const Company = require('../models/Company');
const Internship = require('../models/Internship');
const Attendance = require('../models/Attendance');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');

const REPORTS_DIR = path.join(__dirname, '..', 'uploads', 'reports');
if (!fs.existsSync(REPORTS_DIR)) fs.mkdirSync(REPORTS_DIR, { recursive: true });

// Draws a simple header used by every report type
const drawHeader = (doc, title) => {
  doc.fontSize(20).fillColor('#4F46E5').text('OIMS', { align: 'left' });
  doc.fontSize(14).fillColor('#0F172A').text(title, { align: 'left' });
  doc.moveDown(0.3);
  doc.fontSize(9).fillColor('#64748B').text(`Generated on ${new Date().toLocaleString()}`);
  doc.moveDown(1);
  doc.strokeColor('#E2E8F0').moveTo(50, doc.y).lineTo(545, doc.y).stroke();
  doc.moveDown(1);
};

// @desc    Generate a student report (list of students + profile completion)
// @route   GET /api/reports/students
// @access  Private (admin, university)
exports.generateStudentReport = asyncHandler(async (req, res, next) => {
  const students = await Student.find().populate('user', 'name email');

  const filename = `student-report-${Date.now()}.pdf`;
  const filePath = path.join(REPORTS_DIR, filename);
  const doc = new PDFDocument({ margin: 50 });
  doc.pipe(fs.createWriteStream(filePath));

  drawHeader(doc, 'Student Report');

  students.forEach((s, i) => {
    doc
      .fontSize(11)
      .fillColor('#0F172A')
      .text(`${i + 1}. ${s.user?.name || 'N/A'} (${s.user?.email || 'N/A'})`);
    doc
      .fontSize(9)
      .fillColor('#64748B')
      .text(`   University: ${s.universityName || 'N/A'}  |  Profile completion: ${s.profileCompletion}%`);
    doc.moveDown(0.5);
  });

  doc.end();

  await Report.create({
    type: 'student',
    generatedBy: req.user._id,
    fileUrl: `/uploads/reports/${filename}`,
  });

  res.status(200).json({ success: true, fileUrl: `/uploads/reports/${filename}` });
});

// @desc    Generate a company report
// @route   GET /api/reports/companies
// @access  Private (admin only)
exports.generateCompanyReport = asyncHandler(async (req, res, next) => {
  const companies = await Company.find().populate('user', 'name email');

  const filename = `company-report-${Date.now()}.pdf`;
  const filePath = path.join(REPORTS_DIR, filename);
  const doc = new PDFDocument({ margin: 50 });
  doc.pipe(fs.createWriteStream(filePath));

  drawHeader(doc, 'Company Report');

  companies.forEach((c, i) => {
    doc.fontSize(11).fillColor('#0F172A').text(`${i + 1}. ${c.companyName}`);
    doc
      .fontSize(9)
      .fillColor('#64748B')
      .text(`   Verified: ${c.isVerified ? 'Yes' : 'No'}  |  Industry: ${c.industry || 'N/A'}`);
    doc.moveDown(0.5);
  });

  doc.end();

  await Report.create({
    type: 'company',
    generatedBy: req.user._id,
    fileUrl: `/uploads/reports/${filename}`,
  });

  res.status(200).json({ success: true, fileUrl: `/uploads/reports/${filename}` });
});

// @desc    Generate an internship report
// @route   GET /api/reports/internships
// @access  Private (admin only)
exports.generateInternshipReport = asyncHandler(async (req, res, next) => {
  const internships = await Internship.find().populate('company', 'companyName');

  const filename = `internship-report-${Date.now()}.pdf`;
  const filePath = path.join(REPORTS_DIR, filename);
  const doc = new PDFDocument({ margin: 50 });
  doc.pipe(fs.createWriteStream(filePath));

  drawHeader(doc, 'Internship Report');

  internships.forEach((i, idx) => {
    doc.fontSize(11).fillColor('#0F172A').text(`${idx + 1}. ${i.title} — ${i.company?.companyName || 'N/A'}`);
    doc
      .fontSize(9)
      .fillColor('#64748B')
      .text(`   Status: ${i.status}  |  Applicants: ${i.applicantsCount}  |  Mode: ${i.workMode}`);
    doc.moveDown(0.5);
  });

  doc.end();

  await Report.create({
    type: 'internship',
    generatedBy: req.user._id,
    fileUrl: `/uploads/reports/${filename}`,
  });

  res.status(200).json({ success: true, fileUrl: `/uploads/reports/${filename}` });
});

// @desc    Generate an attendance report for a specific application
// @route   GET /api/reports/attendance/:applicationId
// @access  Private (company, university)
exports.generateAttendanceReport = asyncHandler(async (req, res, next) => {
  const records = await Attendance.find({ application: req.params.applicationId }).sort({ date: 1 });

  const filename = `attendance-report-${Date.now()}.pdf`;
  const filePath = path.join(REPORTS_DIR, filename);
  const doc = new PDFDocument({ margin: 50 });
  doc.pipe(fs.createWriteStream(filePath));

  drawHeader(doc, 'Attendance Report');

  records.forEach((r, i) => {
    doc
      .fontSize(10)
      .fillColor('#0F172A')
      .text(
        `${i + 1}. ${r.date.toDateString()} — Status: ${r.status} — Hours: ${r.hoursWorked ?? 'N/A'}`
      );
    doc.moveDown(0.3);
  });

  doc.end();

  await Report.create({
    type: 'attendance',
    generatedBy: req.user._id,
    filters: { applicationId: req.params.applicationId },
    fileUrl: `/uploads/reports/${filename}`,
  });

  res.status(200).json({ success: true, fileUrl: `/uploads/reports/${filename}` });
});
