const mongoose = require('mongoose');

// Singleton document — always accessed/updated via findOneAndUpdate({}, ..., { upsert: true })
const settingsSchema = new mongoose.Schema(
  {
    siteName: { type: String, default: 'Sarathi Overseas' },
    logo: { url: String, publicId: String },
    favicon: { url: String, publicId: String },
    contactEmail: { type: String, default: '' },
    contactPhone: { type: String, default: '' },
    whatsappNumber: { type: String, default: '' },
    address: { type: String, default: '' },
    mapCoordinates: { lat: Number, lng: Number },
    socialLinks: {
      facebook: String,
      instagram: String,
      youtube: String,
      linkedin: String,
      twitter: String,
    },
    announcementBar: {
      isActive: { type: Boolean, default: false },
      text: String,
      link: String,
    },
    defaultSeo: {
      title: String,
      description: String,
      ogImage: { url: String, publicId: String },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Settings', settingsSchema);
