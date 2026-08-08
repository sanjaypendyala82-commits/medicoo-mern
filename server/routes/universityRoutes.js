const express = require('express');
const controller = require('../controllers/universityController');
const { protect, authorize } = require('../middleware/auth');
const attachUserIfPresent = require('../middleware/optionalAuth');

const router = express.Router();

router.get('/', attachUserIfPresent, controller.getUniversities);
router.get('/:slug', attachUserIfPresent, controller.getUniversityBySlug);

router.post('/', protect, authorize('Super Admin', 'Admin', 'Editor'), controller.createUniversity);
router.put('/:id', protect, authorize('Super Admin', 'Admin', 'Editor'), controller.updateUniversity);
router.delete('/:id', protect, authorize('Super Admin', 'Admin'), controller.deleteUniversity);

module.exports = router;
