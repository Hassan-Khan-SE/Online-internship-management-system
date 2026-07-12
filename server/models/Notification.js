const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      enum: [
        'application_status',
        'new_applicant',
        'task_assigned',
        'task_feedback',
        'message',
        'certificate_ready',
        'internship_approved',
        'company_verified',
        'system',
      ],
      required: true,
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    link: String, // frontend route to navigate to on click
    isRead: { type: Boolean, default: false },

    // Optional reference to the related document (application, task, etc.)
    relatedId: mongoose.Schema.Types.ObjectId,
  },
  { timestamps: true }
);

notificationSchema.index({ recipient: 1, isRead: 1 });

module.exports = mongoose.model('Notification', notificationSchema);
