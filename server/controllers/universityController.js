const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const University = require('../models/University');
const QueryFeatures = require('../utils/queryFeatures');
const { logActivity } = require('../services/activityLogService');

// GET /api/v1/universities  — supports ?country=<id>&q=&sort=&page=&limit=
const getUniversities = asyncHandler(async (req, res) => {
  const baseFilter = req.query.all === 'true' && req.user ? {} : { isPublished: true };

  const features = new QueryFeatures(University.find(baseFilter), req.query)
    .search(['name', 'description', 'city'])
    .filter()
    .sort()
    .paginate();

  const [universities, meta] = await Promise.all([
    features.query.populate('country', 'name slug'),
    features.getMeta(University, baseFilter),
  ]);

  return new ApiResponse(200, { universities, meta }, 'Universities retrieved successfully').send(res);
});

// GET /api/v1/universities/:slug
const getUniversityBySlug = asyncHandler(async (req, res) => {
  const university = await University.findOne({ slug: req.params.slug }).populate('country', 'name slug');
  if (!university || (!university.isPublished && !req.user)) {
    throw ApiError.notFound('University not found');
  }
  return new ApiResponse(200, { university }, 'University retrieved successfully').send(res);
});

// POST /api/v1/universities  (Admin+)
const createUniversity = asyncHandler(async (req, res) => {
  const university = await University.create({ ...req.body, createdBy: req.user._id });

  await logActivity({
    user: req.user._id,
    action: 'CREATE_UNIVERSITY',
    entityType: 'University',
    entityId: university._id,
    description: `Created university "${university.name}"`,
    ipAddress: req.ip,
  });

  return new ApiResponse(201, { university }, 'University created successfully').send(res);
});

// PUT /api/v1/universities/:id  (Admin+)
const updateUniversity = asyncHandler(async (req, res) => {
  const university = await University.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!university) throw ApiError.notFound('University not found');

  await logActivity({
    user: req.user._id,
    action: 'UPDATE_UNIVERSITY',
    entityType: 'University',
    entityId: university._id,
    description: `Updated university "${university.name}"`,
    ipAddress: req.ip,
  });

  return new ApiResponse(200, { university }, 'University updated successfully').send(res);
});

// DELETE /api/v1/universities/:id  (Admin+)
const deleteUniversity = asyncHandler(async (req, res) => {
  const university = await University.findByIdAndDelete(req.params.id);
  if (!university) throw ApiError.notFound('University not found');

  await logActivity({
    user: req.user._id,
    action: 'DELETE_UNIVERSITY',
    entityType: 'University',
    entityId: university._id,
    description: `Deleted university "${university.name}"`,
    ipAddress: req.ip,
  });

  return new ApiResponse(200, {}, 'University deleted successfully').send(res);
});

module.exports = {
  getUniversities,
  getUniversityBySlug,
  createUniversity,
  updateUniversity,
  deleteUniversity,
};
