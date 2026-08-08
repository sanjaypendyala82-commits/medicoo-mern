const cloudinary = require('cloudinary').v2;

const requiredVars = ['CLOUDINARY_CLOUD_NAME', 'CLOUDINARY_API_KEY', 'CLOUDINARY_API_SECRET'];
const missing = requiredVars.filter((v) => !process.env[v]);

if (missing.length) {
  console.warn(
    `[Cloudinary] Missing env vars: ${missing.join(', ')}. Image upload endpoints will fail until these are set.`
  );
} else {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

module.exports = cloudinary;
