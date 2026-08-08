const mongoose = require('mongoose');
const slugify = require('slugify');

const imageSchema = new mongoose.Schema(
  { url: String, publicId: String, alt: String },
  { _id: false }
);

const faqSchema = new mongoose.Schema({ question: String, answer: String }, { _id: false });

const countrySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, unique: true },
    slug: { type: String, unique: true, index: true },
    flagImage: imageSchema,
    coverImage: imageSchema,
    gallery: [imageSchema],

    overview: { type: String, required: true },
    whyStudyHere: { type: String },
    advantages: [{ type: String }],

    eligibility: { type: String },
    admissionRequirements: { type: String },
    admissionProcess: { type: String },

    tuitionFeeRange: {
      min: Number,
      max: Number,
      currency: { type: String, default: 'USD' },
      note: String,
    },
    hostelInfo: { type: String },
    food: { type: String },
    climate: { type: String },
    livingExpenses: { type: String },

    visaInfo: { type: String },
    requiredDocuments: [{ type: String }],

    fmgeNextInfo: { type: String },
    faqs: [faqSchema],

    universityCount: { type: Number, default: 0 },

    seo: {
      title: String,
      description: String,
      canonicalUrl: String,
      ogImage: imageSchema,
    },

    isPublished: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

countrySchema.pre('validate', function generateSlug(next) {
  if (this.name && (!this.slug || this.isModified('name'))) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  next();
});

countrySchema.index({ name: 'text', overview: 'text' });

module.exports = mongoose.model('Country', countrySchema);
