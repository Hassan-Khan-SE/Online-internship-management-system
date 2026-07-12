const mongoose = require('mongoose');

const internshipSchema = new mongoose.Schema(
  {
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Internship title is required'],
      trim: true,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    responsibilities: [String],
    requiredSkills: [{ type: String, trim: true }],

    workMode: {
      type: String,
      enum: ['remote', 'hybrid', 'onsite'],
      required: true,
    },
    location: {
      city: String,
      country: { type: String, default: 'Pakistan' },
    },

    duration: {
      value: { type: Number, required: true }, // e.g. 3
      unit: { type: String, enum: ['weeks', 'months'], default: 'months' },
    },

    stipend: {
      isPaid: { type: Boolean, default: false },
      amount: Number,
      currency: { type: String, default: 'PKR' },
    },

    openings: { type: Number, default: 1, min: 1 },
    applicationDeadline: { type: Date, required: true },

    startDate: Date,

    status: {
      type: String,
      enum: ['draft', 'pending_approval', 'active', 'closed', 'expired'],
      default: 'active',
    },

    // University approval tracking (per spec). Defaults to true so internships
    // remain visible immediately; universities can still review/flag via the
    // approval endpoint without blocking the core apply flow.
    isApprovedByUniversity: { type: Boolean, default: true },

    applicantsCount: { type: Number, default: 0 },
    viewsCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

internshipSchema.index({ title: 'text', description: 'text', requiredSkills: 'text' });

module.exports = mongoose.model('Internship', internshipSchema);
