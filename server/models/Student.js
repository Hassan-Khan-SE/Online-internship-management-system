const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true, // one student profile per user
    },
    university: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // references a user with role 'university'
    },
    universityName: { type: String, trim: true },
    rollNumber: { type: String, trim: true },
    phone: { type: String, trim: true },
    dateOfBirth: Date,
    gender: { type: String, enum: ['male', 'female', 'other', 'prefer_not_to_say'] },
    address: {
      city: String,
      country: { type: String, default: 'Pakistan' },
    },
    bio: { type: String, maxlength: 500 },

    education: [
      {
        degree: String,
        institution: String,
        fieldOfStudy: String,
        startYear: Number,
        endYear: Number,
        gpa: Number,
      },
    ],

    experience: [
      {
        title: String,
        company: String,
        description: String,
        startDate: Date,
        endDate: Date,
        isCurrent: { type: Boolean, default: false },
      },
    ],

    skills: [{ type: String, trim: true }],

    resume: {
      url: String, // path/url to uploaded PDF
      uploadedAt: Date,
    },

    portfolioLinks: {
      github: String,
      linkedin: String,
      website: String,
    },

    profileCompletion: {
      type: Number,
      default: 0, // percentage, calculated on profile update
      min: 0,
      max: 100,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Student', studentSchema);
