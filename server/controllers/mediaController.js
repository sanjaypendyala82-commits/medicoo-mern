const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const Media = require('../models/Media');
const { uploadImage, deleteImage } = require('../services/cloudinaryService');

// POST /api/v1/media/upload  (Editor+, multipart/form-data, field name "image")
const uploadMedia = asyncHandler(async (req, res) => {
  if (!req.file) throw ApiError.badRequest('No image file provided');

  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
  if (!allowedTypes.includes(req.file.mimetype)) {
    throw ApiError.badRequest('Only JPEG, PNG and WEBP images are allowed');
  }
  const maxSizeBytes = 5 * 1024 * 1024; // 5MB
  if (req.file.size > maxSizeBytes) {
    throw ApiError.badRequest('Image must be smaller than 5MB');
  }

  const folder = `sarathi-overseas/${req.body.folder || 'general'}`;
  const { url, publicId } = await uploadImage(req.file.buffer, folder);

  const media = await Media.create({
    url,
    publicId,
    fileName: req.file.originalname,
    fileType: req.file.mimetype,
    fileSize: req.file.size,
    alt: req.body.alt || '',
    folder: req.body.folder || 'general',
    uploadedBy: req.user._id,
  });

  return new ApiResponse(201, { media }, 'Image uploaded successfully').send(res);
});

// GET /api/v1/media  (Editor+)
const getMedia = asyncHandler(async (req, res) => {
  const media = await Media.find().sort('-createdAt').limit(100);
  return new ApiResponse(200, { media }, 'Media library retrieved').send(res);
});

// DELETE /api/v1/media/:id  (Admin+)
const deleteMedia = asyncHandler(async (req, res) => {
  const media = await Media.findById(req.params.id);
  if (!media) throw ApiError.notFound('Media not found');

  await deleteImage(media.publicId);
  await media.deleteOne();

  return new ApiResponse(200, {}, 'Media deleted successfully').send(res);
});

module.exports = { uploadMedia, getMedia, deleteMedia };
