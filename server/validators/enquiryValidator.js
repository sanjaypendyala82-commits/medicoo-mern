const { body } = require('express-validator');

const createEnquiryValidator = [
  body('fullName').trim().notEmpty().withMessage('Full name is required'),
  body('phone')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required')
    .matches(/^[+]?[\d\s-]{7,15}$/)
    .withMessage('Please provide a valid phone number'),
  body('email').isEmail().withMessage('A valid email is required').normalizeEmail(),
  body('country').optional().isMongoId().withMessage('Invalid country'),
  body('preferredUniversity').optional().isMongoId().withMessage('Invalid university'),
  body('neetScore').optional().isInt({ min: 0, max: 720 }).withMessage('NEET score must be between 0 and 720'),
  body('preferredContactMethod')
    .optional()
    .isIn(['Phone', 'Email', 'WhatsApp'])
    .withMessage('Invalid contact method'),
];

const updateEnquiryStatusValidator = [
  body('status')
    .isIn(['New', 'Contacted', 'Follow-up', 'Qualified', 'Converted', 'Closed'])
    .withMessage('Invalid status'),
];

module.exports = { createEnquiryValidator, updateEnquiryStatusValidator };
