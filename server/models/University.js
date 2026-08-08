const mongoose = require('mongoose');
const slugify = require('slugify');

const imageSchema = new mongoose.Schema(
  { url: String, publicId: String, alt: String },
  { _id: false }
);
const faqSchema = new mongoose.Schema({ question: String, answer: String }, { _id: false });

const universitySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    country: { type: mongoose.Schema.Types.ObjectId, ref: 'Country', required: true, index: true },
    city: { type: String, required: true },

    logo: imageSchema,
    coverImage: imageSchema,
    gallery: [imageSchema],

    description: { type: String, required: true },
    establishedYear: Number,
    ranking: { type: String },
    recognition: [{ type: String }],

    courses: [
      {
        name: { type: String, required: true },
        durationYears: Number,
        medium: { type: String, default: 'English' },
      },
    ],

    tuitionFee: {
      amount: Number,
      currency: { type: String, default: 'USD' },
      period: { type: String, default: 'per year' },
      note: String,
    },
    hostelFee: {
      amount: Number,
      currency: { type: String, default: 'USD' },
      period: { type: String, default: 'per year' },
      note: String,
    },

    eligibility: { type: String },
    admissionProcess: { type: String },
    facilities: [{ type: String }],
    clinicalTrainingInfo: { type: String },

    faqs: [faqSchema],

    seo: {
      title: String,
      description: String,
      canonicalUrl: String,
      ogImage: imageSchema,
    },

    isFeatured: { type: Boolean, default: false },
    isPublished: { type: Boolean, default: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

universitySchema.pre('validate', function generateSlug(next) {
  if (this.name && (!this.slug || this.isModified('name'))) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  next();
});

universitySchema.index({ name: 'text', description: 'text', city: 'text' });

module.exports = mongoose.model('University', universitySchema);
