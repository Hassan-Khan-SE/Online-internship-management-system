const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Application',
      required: true,
    },
    assignedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // company/mentor
      required: true,
    },
    title: { type: String, required: true, trim: true },
    description: String,
    dueDate: Date,

    status: {
      type: String,
      enum: ['pending', 'submitted', 'approved', 'needs_revision'],
      default: 'pending',
    },

    submission: {
      text: String,
      files: [String], // uploaded file URLs
      submittedAt: Date,
    },

    feedback: String,
    rating: { type: Number, min: 1, max: 5 }, // used for performance evaluation
  },
  { timestamps: true }
);

module.exports = mongoose.model('Task', taskSchema);
