const express = require('express');
const factory = require('../controllers/factory');
const Tag = require('../models/Tag');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();
const staffOnly = authorize('Super Admin', 'Admin', 'Editor');

router.get('/', factory.getAll(Tag, { searchFields: ['name'] }));
router.post('/', protect, staffOnly, factory.createOne(Tag));
router.delete('/:id', protect, authorize('Super Admin', 'Admin'), factory.deleteOne(Tag));

module.exports = router;
