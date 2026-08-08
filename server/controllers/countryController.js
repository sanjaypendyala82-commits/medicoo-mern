const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const Country = require('../models/Country');
const University = require('../models/University');
const QueryFeatures = require('../utils/queryFeatures');
const { logActivity } = require('../services/activityLogService');

// GET /api/v1/countries  (public: only published; admin: all via ?all=true)
const getCountries = asyncHandler(async (req, res) => {
  const baseFilter = req.query.all === 'true' && req.user ? {} : { isPublished: true };

  const features = new QueryFeatures(Country.find(baseFilter), req.query)
    .search(['name', 'overview'])
    .filter()
    .sort()
    .paginate();

  const [countries, meta] = await Promise.all([
    features.query,
    features.getMeta(Country, baseFilter),
  ]);

  return new ApiResponse(200, { countries, meta }, 'Countries retrieved successfully').send(res);
});

// GET /api/v1/countries/:slug
const getCountryBySlug = asyncHandler(async (req, res) => {
  const country = await Country.findOne({ slug: req.params.slug });
  if (!country || (!country.isPublished && !req.user)) {
    throw ApiError.notFound('Country not found');
  }

  const universities = await University.find({ country: country._id, isPublished: true }).select(
    'name slug logo city tuitionFee'
  );

  return new ApiResponse(200, { country, universities }, 'Country retrieved successfully').send(res);
});

// POST /api/v1/countries  (Admin+)
const createCountry = asyncHandler(async (req, res) => {
  const country = await Country.create({ ...req.body, createdBy: req.user._id });

  await logActivity({
    user: req.user._id,
    action: 'CREATE_COUNTRY',
    entityType: 'Country',
    entityId: country._id,
    description: `Created country "${country.name}"`,
    ipAddress: req.ip,
  });

  return new ApiResponse(201, { country }, 'Country created successfully').send(res);
});

// PUT /api/v1/countries/:id  (Admin+)
const updateCountry = asyncHandler(async (req, res) => {
  const country = await Country.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!country) throw ApiError.notFound('Country not found');

  await logActivity({
    user: req.user._id,
    action: 'UPDATE_COUNTRY',
    entityType: 'Country',
    entityId: country._id,
    description: `Updated country "${country.name}"`,
    ipAddress: req.ip,
  });

  return new ApiResponse(200, { country }, 'Country updated successfully').send(res);
});

// DELETE /api/v1/countries/:id  (Admin+)
const deleteCountry = asyncHandler(async (req, res) => {
  const country = await Country.findById(req.params.id);
  if (!country) throw ApiError.notFound('Country not found');

  const universityCount = await University.countDocuments({ country: country._id });
  if (universityCount > 0) {
    throw ApiError.badRequest(
      `Cannot delete: ${universityCount} universities are linked to this country. Reassign or delete them first.`
    );
  }

  await country.deleteOne();

  await logActivity({
    user: req.user._id,
    action: 'DELETE_COUNTRY',
    entityType: 'Country',
    entityId: country._id,
    description: `Deleted country "${country.name}"`,
    ipAddress: req.ip,
  });

  return new ApiResponse(200, {}, 'Country deleted successfully').send(res);
});

module.exports = { getCountries, getCountryBySlug, createCountry, updateCountry, deleteCountry };
