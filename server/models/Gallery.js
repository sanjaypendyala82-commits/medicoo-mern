const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    image: {
      url: { type: String, required: true },
      publicId: String,
      alt: String,
    },
    category: { type: String, enum: ['Campus', 'Event', 'Student Life', 'Office', 'Other'], default: 'Other' },
    country: { type: mongoose.Schema.Types.ObjectId, ref: 'Country' },
    university: { type: mongoose.Schema.Types.ObjectId, ref: 'University' },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Gallery', gallerySchema);
