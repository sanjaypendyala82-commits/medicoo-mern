const express = require('express');
const controller = require('../controllers/enquiryController');
const { protect, authorize } = require('../middleware/auth');
const { formLimiter } = require('../middleware/rateLimiter');
const validate = require('../validators/validate');
const {
  createEnquiryValidator,
  updateEnquiryStatusValidator,
} = require('../validators/enquiryValidator');

const router = express.Router();

// Public
router.post('/', formLimiter, createEnquiryValidator, validate, controller.createEnquiry);

// Admin/Counsellor
router.get('/', protect, authorize('Super Admin', 'Admin', 'Counsellor'), controller.getEnquiries);
router.get('/:id', protect, authorize('Super Admin', 'Admin', 'Counsellor'), controller.getEnquiryById);
router.patch(
  '/:id/status',
  protect,
  authorize('Super Admin', 'Admin', 'Counsellor'),
  updateEnquiryStatusValidator,
  validate,
  controller.updateEnquiryStatus
);
router.patch('/:id/assign', protect, authorize('Super Admin', 'Admin'), controller.assignCounsellor);
router.post('/:id/notes', protect, authorize('Super Admin', 'Admin', 'Counsellor'), controller.addNote);
router.delete('/:id', protect, authorize('Super Admin', 'Admin'), controller.deleteEnquiry);

module.exports = router;
