const express = require('express');
const factory = require('../controllers/factory');
const Testimonial = require('../models/Testimonial');
const { protect, authorize } = require('../middleware/auth');
const attachUserIfPresent = require('../middleware/optionalAuth');

const router = express.Router();
const staffOnly = authorize('Super Admin', 'Admin', 'Editor');

router.get('/', attachUserIfPresent, factory.getAll(Testimonial, { searchFields: ['studentName', 'message'], publicFilter: { isPublished: true } }));
router.get('/:id', factory.getOne(Testimonial));
router.post('/', protect, staffOnly, factory.createOne(Testimonial));
router.put('/:id', protect, staffOnly, factory.updateOne(Testimonial));
router.delete('/:id', protect, authorize('Super Admin', 'Admin'), factory.deleteOne(Testimonial));

module.exports = router;
