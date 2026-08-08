const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const Blog = require('../models/Blog');
const QueryFeatures = require('../utils/queryFeatures');
const { logActivity } = require('../services/activityLogService');

// GET /api/v1/blogs
const getBlogs = asyncHandler(async (req, res) => {
  const baseFilter = req.query.all === 'true' && req.user ? {} : { status: 'published' };

  const features = new QueryFeatures(Blog.find(baseFilter), req.query)
    .search(['title', 'excerpt', 'content'])
    .filter()
    .sort()
    .paginate();

  const [blogs, meta] = await Promise.all([
    features.query.populate('author', 'name').populate('category', 'name slug').populate('tags', 'name slug'),
    features.getMeta(Blog, baseFilter),
  ]);

  return new ApiResponse(200, { blogs, meta }, 'Blogs retrieved successfully').send(res);
});

// GET /api/v1/blogs/:slug
const getBlogBySlug = asyncHandler(async (req, res) => {
  const blog = await Blog.findOne({ slug: req.params.slug })
    .populate('author', 'name avatar')
    .populate('category', 'name slug')
    .populate('tags', 'name slug');

  if (!blog || (blog.status !== 'published' && !req.user)) {
    throw ApiError.notFound('Blog post not found');
  }

  blog.views += 1;
  await blog.save({ validateBeforeSave: false });

  const relatedBlogs = await Blog.find({
    _id: { $ne: blog._id },
    category: blog.category,
    status: 'published',
  })
    .limit(3)
    .select('title slug excerpt featuredImage publishedAt');

  return new ApiResponse(200, { blog, relatedBlogs }, 'Blog retrieved successfully').send(res);
});

// POST /api/v1/blogs  (Editor+)
const createBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.create({ ...req.body, author: req.body.author || req.user._id });

  await logActivity({
    user: req.user._id,
    action: 'CREATE_BLOG',
    entityType: 'Blog',
    entityId: blog._id,
    description: `Created blog "${blog.title}"`,
    ipAddress: req.ip,
  });

  return new ApiResponse(201, { blog }, 'Blog created successfully').send(res);
});

// PUT /api/v1/blogs/:id  (Editor+)
const updateBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!blog) throw ApiError.notFound('Blog post not found');

  await logActivity({
    user: req.user._id,
    action: 'UPDATE_BLOG',
    entityType: 'Blog',
    entityId: blog._id,
    description: `Updated blog "${blog.title}"`,
    ipAddress: req.ip,
  });

  return new ApiResponse(200, { blog }, 'Blog updated successfully').send(res);
});

// PATCH /api/v1/blogs/:id/status  (Editor+)
const updateBlogStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (!['draft', 'published'].includes(status)) {
    throw ApiError.badRequest('Status must be "draft" or "published"');
  }

  const blog = await Blog.findByIdAndUpdate(req.params.id, { status }, { new: true });
  if (!blog) throw ApiError.notFound('Blog post not found');

  return new ApiResponse(200, { blog }, `Blog ${status === 'published' ? 'published' : 'moved to draft'}`).send(res);
});

// DELETE /api/v1/blogs/:id  (Admin+)
const deleteBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findByIdAndDelete(req.params.id);
  if (!blog) throw ApiError.notFound('Blog post not found');

  await logActivity({
    user: req.user._id,
    action: 'DELETE_BLOG',
    entityType: 'Blog',
    entityId: blog._id,
    description: `Deleted blog "${blog.title}"`,
    ipAddress: req.ip,
  });

  return new ApiResponse(200, {}, 'Blog deleted successfully').send(res);
});

module.exports = { getBlogs, getBlogBySlug, createBlog, updateBlog, updateBlogStatus, deleteBlog };
