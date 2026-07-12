const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Application',
      required: true,
    },
    date: {
      type: Date,
      required: true,
      default: Date.now,
    },
    checkIn: Date,
    checkOut: Date,
    hoursWorked: Number, // calculated on checkout
    status: {
      type: String,
      enum: ['present', 'absent', 'half_day', 'leave'],
      default: 'present',
    },
    notes: String,
  },
  { timestamps: true }
);

// One attendance record per student per application per day
attendanceSchema.index({ student: 1, application: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Attendance', attendanceSchema);
