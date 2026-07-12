const mongoose = require('mongoose');

const companySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    logo: { type: String, default: '' },
    website: String,
    industry: String,
    companySize: {
      type: String,
      enum: ['1-10', '11-50', '51-200', '201-500', '500+'],
    },
    description: { type: String, maxlength: 2000 },
    address: {
      city: String,
      country: { type: String, default: 'Pakistan' },
    },
    phone: String,

    // Admin verifies companies before they can post internships
    isVerified: {
      type: Boolean,
      default: false,
    },
    verifiedAt: Date,

    socialLinks: {
      linkedin: String,
      facebook: String,
      twitter: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Company', companySchema);
