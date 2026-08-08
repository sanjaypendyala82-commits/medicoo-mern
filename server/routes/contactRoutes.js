const express = require('express');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const factory = require('../controllers/factory');
const ContactMessage = require('../models/ContactMessage');
const { protect, authorize } = require('../middleware/auth');
const { formLimiter } = require('../middleware/rateLimiter');
const emailService = require('../services/emailService');

const router = express.Router();
const staffOnly = authorize('Super Admin', 'Admin', 'Counsellor');

// Public — contact form submission
router.post(
  '/',
  formLimiter,
  asyncHandler(async (req, res) => {
    const message = await ContactMessage.create({ ...req.body, ipAddress: req.ip });
    emailService.sendContactNotificationToAdmin(message);
    return new ApiResponse(201, {}, 'Your message has been sent. We will get back to you shortly.').send(res);
  })
);

router.get('/', protect, staffOnly, factory.getAll(ContactMessage, { searchFields: ['name', 'email', 'subject'] }));
router.get('/:id', protect, staffOnly, factory.getOne(ContactMessage));
router.put('/:id', protect, staffOnly, factory.updateOne(ContactMessage));
router.delete('/:id', protect, authorize('Super Admin', 'Admin'), factory.deleteOne(ContactMessage));

module.exports = router;
