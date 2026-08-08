const express = require('express');
const controller = require('../controllers/blogController');
const { protect, authorize } = require('../middleware/auth');
const attachUserIfPresent = require('../middleware/optionalAuth');

const router = express.Router();

router.get('/', attachUserIfPresent, controller.getBlogs);
router.get('/:slug', attachUserIfPresent, controller.getBlogBySlug);

router.post('/', protect, authorize('Super Admin', 'Admin', 'Editor'), controller.createBlog);
router.put('/:id', protect, authorize('Super Admin', 'Admin', 'Editor'), controller.updateBlog);
router.patch('/:id/status', protect, authorize('Super Admin', 'Admin', 'Editor'), controller.updateBlogStatus);
router.delete('/:id', protect, authorize('Super Admin', 'Admin'), controller.deleteBlog);

module.exports = router;
