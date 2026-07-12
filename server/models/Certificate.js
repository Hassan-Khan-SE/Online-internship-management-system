const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema(
  {
    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Application',
      required: true,
      unique: true, // one certificate per completed application
    },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    certificateNumber: {
      type: String,
      required: true,
      unique: true, // e.g. OIMS-2026-000123, used for verification
    },
    issuedDate: { type: Date, default: Date.now },
    fileUrl: String, // generated PDF path
    status: {
      type: String,
      enum: ['pending', 'issued', 'revoked'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Certificate', certificateSchema);
