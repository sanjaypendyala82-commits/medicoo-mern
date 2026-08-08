const mongoose = require('mongoose');

const mediaSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, required: true },
    fileName: { type: String },
    fileType: { type: String },
    fileSize: { type: Number },
    alt: { type: String },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    folder: { type: String, default: 'general' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Media', mediaSchema);
