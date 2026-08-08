const express = require('express');
const factory = require('../controllers/factory');
const Category = require('../models/Category');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();
const staffOnly = authorize('Super Admin', 'Admin', 'Editor');

router.get('/', factory.getAll(Category, { searchFields: ['name'] }));
router.get('/:id', factory.getOne(Category));
router.post('/', protect, staffOnly, factory.createOne(Category));
router.put('/:id', protect, staffOnly, factory.updateOne(Category));
router.delete('/:id', protect, authorize('Super Admin', 'Admin'), factory.deleteOne(Category));

module.exports = router;
