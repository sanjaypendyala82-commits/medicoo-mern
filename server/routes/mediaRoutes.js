const express = require('express');
const controller = require('../controllers/mediaController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();
const staffOnly = authorize('Super Admin', 'Admin', 'Editor');

router.get('/', protect, staffOnly, controller.getMedia);
router.post('/upload', protect, staffOnly, upload.single('image'), controller.uploadMedia);
router.delete('/:id', protect, authorize('Super Admin', 'Admin'), controller.deleteMedia);

module.exports = router;
