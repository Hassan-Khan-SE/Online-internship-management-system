const mongoose = require('mongoose');

// Kept as its own collection (instead of an array field on Student) so that
// saving/unsaving is a cheap single-document operation and doesn't require
// rewriting the whole Student document every time.
const savedInternshipSchema = new mongoose.Schema(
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
  },
  { timestamps: true }
);

savedInternshipSchema.index({ student: 1, internship: 1 }, { unique: true });

module.exports = mongoose.model('SavedInternship', savedInternshipSchema);
