const express = require('express');
const controller = require('../controllers/dashboardController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();
const staffOnly = authorize('Super Admin', 'Admin', 'Counsellor');

router.get('/summary', protect, staffOnly, controller.getSummary);
router.get('/enquiries-by-country', protect, staffOnly, controller.getEnquiriesByCountry);
router.get('/enquiries-monthly', protect, staffOnly, controller.getMonthlyEnquiries);

module.exports = router;
