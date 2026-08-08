const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const QueryFeatures = require('../utils/queryFeatures');

/**
 * Generic CRUD factory for straightforward models (Testimonial, Faq, Gallery,
 * Category, Tag, ContactMessage). Keeps controllers DRY while still allowing
 * each resource its own routes/middleware/permissions.
 */
const getAll = (Model, { searchFields = [], publicFilter = null } = {}) =>
  asyncHandler(async (req, res) => {
    const baseFilter = publicFilter && !req.user ? publicFilter : {};

    const features = new QueryFeatures(Model.find(baseFilter), req.query)
      .search(searchFields)
      .filter()
      .sort()
      .paginate();

    const [items, meta] = await Promise.all([features.query, features.getMeta(Model, baseFilter)]);

    return new ApiResponse(200, { items, meta }, `${Model.modelName} list retrieved`).send(res);
  });

const getOne = (Model) =>
  asyncHandler(async (req, res) => {
    const item = await Model.findById(req.params.id);
    if (!item) throw ApiError.notFound(`${Model.modelName} not found`);
    return new ApiResponse(200, { item }, `${Model.modelName} retrieved`).send(res);
  });

const createOne = (Model) =>
  asyncHandler(async (req, res) => {
    const item = await Model.create(req.body);
    return new ApiResponse(201, { item }, `${Model.modelName} created successfully`).send(res);
  });

const updateOne = (Model) =>
  asyncHandler(async (req, res) => {
    const item = await Model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) throw ApiError.notFound(`${Model.modelName} not found`);
    return new ApiResponse(200, { item }, `${Model.modelName} updated successfully`).send(res);
  });

const deleteOne = (Model) =>
  asyncHandler(async (req, res) => {
    const item = await Model.findByIdAndDelete(req.params.id);
    if (!item) throw ApiError.notFound(`${Model.modelName} not found`);
    return new ApiResponse(200, {}, `${Model.modelName} deleted successfully`).send(res);
  });

module.exports = { getAll, getOne, createOne, updateOne, deleteOne };
