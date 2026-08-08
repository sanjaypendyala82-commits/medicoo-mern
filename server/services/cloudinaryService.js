const cloudinary = require('../config/cloudinary');
const ApiError = require('../utils/ApiError');

/**
 * Uploads a file buffer to Cloudinary.
 * @param {Buffer} fileBuffer
 * @param {string} folder - e.g. 'sarathi-overseas/blogs'
 */
const uploadImage = (fileBuffer, folder = 'sarathi-overseas/general') =>
  new Promise((resolve, reject) => {
    if (!process.env.CLOUDINARY_CLOUD_NAME) {
      return reject(ApiError.internal('Cloudinary is not configured on the server'));
    }
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: 'image', transformation: [{ quality: 'auto', fetch_format: 'auto' }] },
      (error, result) => {
        if (error) return reject(ApiError.internal(`Image upload failed: ${error.message}`));
        return resolve({ url: result.secure_url, publicId: result.public_id });
      }
    );
    stream.end(fileBuffer);
  });

const deleteImage = async (publicId) => {
  if (!publicId) return null;
  try {
    return await cloudinary.uploader.destroy(publicId);
  } catch (err) {
    console.error(`[Cloudinary] Failed to delete image ${publicId}: ${err.message}`);
    return null;
  }
};

module.exports = { uploadImage, deleteImage };
