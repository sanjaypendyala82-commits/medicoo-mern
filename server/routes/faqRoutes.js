const express = require('express');
const factory = require('../controllers/factory');
const Faq = require('../models/Faq');
const { protect, authorize } = require('../middleware/auth');
const attachUserIfPresent = require('../middleware/optionalAuth');

const router = express.Router();
const staffOnly = authorize('Super Admin', 'Admin', 'Editor');

router.get('/', attachUserIfPresent, factory.getAll(Faq, { searchFields: ['question', 'answer'], publicFilter: { isPublished: true } }));
router.get('/:id', factory.getOne(Faq));
router.post('/', protect, staffOnly, factory.createOne(Faq));
router.put('/:id', protect, staffOnly, factory.updateOne(Faq));
router.delete('/:id', protect, authorize('Super Admin', 'Admin'), factory.deleteOne(Faq));

module.exports = router;
