const express = require('express');

const router = express.Router();

router.use('/auth', require('./authRoutes'));
router.use('/countries', require('./countryRoutes'));
router.use('/universities', require('./universityRoutes'));
router.use('/blogs', require('./blogRoutes'));
router.use('/categories', require('./categoryRoutes'));
router.use('/tags', require('./tagRoutes'));
router.use('/enquiries', require('./enquiryRoutes'));
router.use('/contact-messages', require('./contactRoutes'));
router.use('/testimonials', require('./testimonialRoutes'));
router.use('/gallery', require('./galleryRoutes'));
router.use('/faqs', require('./faqRoutes'));
router.use('/media', require('./mediaRoutes'));
router.use('/settings', require('./settingsRoutes'));
router.use('/dashboard', require('./dashboardRoutes'));

// Simple health check for uptime monitors / Render
router.get('/health', (req, res) => {
  res.status(200).json({ success: true, message: 'API is healthy', data: { timestamp: new Date().toISOString() } });
});

module.exports = router;
