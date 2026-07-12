const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    internship: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Internship',
      required: true,
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    coverLetter: { type: String, maxlength: 2000 },
    resumeUsed: { type: String }, // snapshot of resume URL at time of application

    status: {
      type: String,
      enum: ['applied', 'shortlisted', 'accepted', 'rejected', 'withdrawn', 'completed'],
      default: 'applied',
    },

    mentor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // a company-side user acting as mentor
    },

    statusHistory: [
      {
        status: String,
        changedAt: { type: Date, default: Date.now },
        note: String,
      },
    ],

    appliedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// A student can only apply once to the same internship
applicationSchema.index({ student: 1, internship: 1 }, { unique: true });

module.exports = mongoose.model('Application', applicationSchema);
