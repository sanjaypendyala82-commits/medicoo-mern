const express = require('express');
const factory = require('../controllers/factory');
const Gallery = require('../models/Gallery');
const { protect, authorize } = require('../middleware/auth');
const attachUserIfPresent = require('../middleware/optionalAuth');

const router = express.Router();
const staffOnly = authorize('Super Admin', 'Admin', 'Editor');

router.get('/', attachUserIfPresent, factory.getAll(Gallery, { searchFields: ['title'], publicFilter: { isPublished: true } }));
router.get('/:id', factory.getOne(Gallery));
router.post('/', protect, staffOnly, factory.createOne(Gallery));
router.put('/:id', protect, staffOnly, factory.updateOne(Gallery));
router.delete('/:id', protect, authorize('Super Admin', 'Admin'), factory.deleteOne(Gallery));

module.exports = router;
