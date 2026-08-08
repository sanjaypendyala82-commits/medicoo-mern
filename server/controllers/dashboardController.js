const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const Enquiry = require('../models/Enquiry');
const Country = require('../models/Country');
const University = require('../models/University');
const Blog = require('../models/Blog');
const ContactMessage = require('../models/ContactMessage');
const Testimonial = require('../models/Testimonial');

// GET /api/v1/dashboard/summary  (Counsellor+)
const getSummary = asyncHandler(async (req, res) => {
  const [
    totalEnquiries,
    newEnquiries,
    convertedEnquiries,
    countryCount,
    universityCount,
    blogCount,
    unreadMessages,
    testimonialCount,
  ] = await Promise.all([
    Enquiry.countDocuments(),
    Enquiry.countDocuments({ status: 'New' }),
    Enquiry.countDocuments({ status: 'Converted' }),
    Country.countDocuments(),
    University.countDocuments(),
    Blog.countDocuments({ status: 'published' }),
    ContactMessage.countDocuments({ status: 'Unread' }),
    Testimonial.countDocuments(),
  ]);

  return new ApiResponse(200, {
    totalEnquiries,
    newEnquiries,
    convertedEnquiries,
    countryCount,
    universityCount,
    blogCount,
    unreadMessages,
    testimonialCount,
  }, 'Dashboard summary retrieved').send(res);
});

// GET /api/v1/dashboard/enquiries-by-country
const getEnquiriesByCountry = asyncHandler(async (req, res) => {
  const results = await Enquiry.aggregate([
    { $match: { country: { $ne: null } } },
    { $group: { _id: '$country', count: { $sum: 1 } } },
    {
      $lookup: { from: 'countries', localField: '_id', foreignField: '_id', as: 'country' },
    },
    { $unwind: '$country' },
    { $project: { _id: 0, country: '$country.name', count: 1 } },
    { $sort: { count: -1 } },
  ]);

  return new ApiResponse(200, { results }, 'Enquiries by country retrieved').send(res);
});

// GET /api/v1/dashboard/enquiries-monthly
const getMonthlyEnquiries = asyncHandler(async (req, res) => {
  const twelveMonthsAgo = new Date();
  twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 11);
  twelveMonthsAgo.setDate(1);

  const results = await Enquiry.aggregate([
    { $match: { createdAt: { $gte: twelveMonthsAgo } } },
    {
      $group: {
        _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
        count: { $sum: 1 },
      },
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
  ]);

  return new ApiResponse(200, { results }, 'Monthly enquiry trend retrieved').send(res);
});

module.exports = { getSummary, getEnquiriesByCountry, getMonthlyEnquiries };
