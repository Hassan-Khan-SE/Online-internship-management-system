const { body } = require('express-validator');

exports.createInternshipValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('category').notEmpty().withMessage('Category is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('workMode').isIn(['remote', 'hybrid', 'onsite']).withMessage('Invalid work mode'),
  body('duration.value').isInt({ min: 1 }).withMessage('Duration value is required'),
  body('applicationDeadline').isISO8601().withMessage('Valid application deadline is required'),
];
