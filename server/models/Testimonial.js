const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema(
  {
    studentName: { type: String, required: true, trim: true },
    photo: { url: String, publicId: String },
    country: { type: mongoose.Schema.Types.ObjectId, ref: 'Country' },
    university: { type: mongoose.Schema.Types.ObjectId, ref: 'University' },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    message: { type: String, required: true },
    videoUrl: { type: String },
    isPublished: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Testimonial', testimonialSchema);
