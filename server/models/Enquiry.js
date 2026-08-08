const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
  {
    text: { type: String, required: true },
    addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    addedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const enquirySchema = new mongoose.Schema(
  {
    fullName: { type: String, required: [true, 'Full name is required'], trim: true },
    phone: { type: String, required: [true, 'Phone number is required'], trim: true },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    country: { type: mongoose.Schema.Types.ObjectId, ref: 'Country' },
    preferredUniversity: { type: mongoose.Schema.Types.ObjectId, ref: 'University' },
    neetScore: { type: Number, min: 0, max: 720 },
    qualification: { type: String },
    course: { type: String, default: 'MBBS' },
    message: { type: String },
    preferredContactMethod: {
      type: String,
      enum: ['Phone', 'Email', 'WhatsApp'],
      default: 'Phone',
    },

    status: {
      type: String,
      enum: ['New', 'Contacted', 'Follow-up', 'Qualified', 'Converted', 'Closed'],
      default: 'New',
      index: true,
    },
    assignedCounsellor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    notes: [noteSchema],

    source: { type: String, default: 'website' },
    ipAddress: { type: String },
  },
  { timestamps: true }
);

enquirySchema.index({ fullName: 'text', email: 'text', phone: 'text' });

module.exports = mongoose.model('Enquiry', enquirySchema);
