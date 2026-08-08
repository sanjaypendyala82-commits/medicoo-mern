const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const Enquiry = require('../models/Enquiry');
const QueryFeatures = require('../utils/queryFeatures');
const emailService = require('../services/emailService');
const { logActivity } = require('../services/activityLogService');

// POST /api/v1/enquiries  (public)
const createEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.create({
    ...req.body,
    ipAddress: req.ip,
    source: req.body.source || 'website',
  });

  // Fire-and-forget — email failures must never block the user-facing response
  emailService.sendEnquiryConfirmation(enquiry);
  emailService.sendEnquiryNotificationToAdmin(enquiry);

  return new ApiResponse(
    201,
    { enquiry: { id: enquiry._id, fullName: enquiry.fullName } },
    'Thank you! Your enquiry has been received. Our counsellor will contact you soon.'
  ).send(res);
});

// GET /api/v1/enquiries  (Counsellor+)
const getEnquiries = asyncHandler(async (req, res) => {
  const baseFilter = {};
  // Counsellors only see enquiries assigned to them unless they're Admin/Super Admin
  if (req.user.role === 'Counsellor') {
    baseFilter.assignedCounsellor = req.user._id;
  }

  const features = new QueryFeatures(Enquiry.find(baseFilter), req.query)
    .search(['fullName', 'email', 'phone'])
    .filter()
    .sort()
    .paginate();

  const [enquiries, meta] = await Promise.all([
    features.query.populate('country', 'name').populate('preferredUniversity', 'name').populate('assignedCounsellor', 'name'),
    features.getMeta(Enquiry, baseFilter),
  ]);

  return new ApiResponse(200, { enquiries, meta }, 'Enquiries retrieved successfully').send(res);
});

// GET /api/v1/enquiries/:id  (Counsellor+)
const getEnquiryById = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findById(req.params.id)
    .populate('country', 'name')
    .populate('preferredUniversity', 'name')
    .populate('assignedCounsellor', 'name email')
    .populate('notes.addedBy', 'name');

  if (!enquiry) throw ApiError.notFound('Enquiry not found');

  return new ApiResponse(200, { enquiry }, 'Enquiry retrieved successfully').send(res);
});

// PATCH /api/v1/enquiries/:id/status  (Counsellor+)
const updateEnquiryStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  const enquiry = await Enquiry.findByIdAndUpdate(req.params.id, { status }, { new: true });
  if (!enquiry) throw ApiError.notFound('Enquiry not found');

  await logActivity({
    user: req.user._id,
    action: 'UPDATE_ENQUIRY_STATUS',
    entityType: 'Enquiry',
    entityId: enquiry._id,
    description: `Set status of enquiry from ${enquiry.fullName} to "${status}"`,
    ipAddress: req.ip,
  });

  return new ApiResponse(200, { enquiry }, 'Enquiry status updated').send(res);
});

// PATCH /api/v1/enquiries/:id/assign  (Admin+)
const assignCounsellor = asyncHandler(async (req, res) => {
  const { counsellorId } = req.body;
  if (!counsellorId) throw ApiError.badRequest('counsellorId is required');

  const enquiry = await Enquiry.findByIdAndUpdate(
    req.params.id,
    { assignedCounsellor: counsellorId },
    { new: true }
  ).populate('assignedCounsellor', 'name email');

  if (!enquiry) throw ApiError.notFound('Enquiry not found');

  return new ApiResponse(200, { enquiry }, 'Counsellor assigned successfully').send(res);
});

// POST /api/v1/enquiries/:id/notes  (Counsellor+)
const addNote = asyncHandler(async (req, res) => {
  const { text } = req.body;
  if (!text || !text.trim()) throw ApiError.badRequest('Note text is required');

  const enquiry = await Enquiry.findByIdAndUpdate(
    req.params.id,
    { $push: { notes: { text, addedBy: req.user._id } } },
    { new: true }
  ).populate('notes.addedBy', 'name');

  if (!enquiry) throw ApiError.notFound('Enquiry not found');

  return new ApiResponse(201, { enquiry }, 'Note added successfully').send(res);
});

// DELETE /api/v1/enquiries/:id  (Admin+)
const deleteEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
  if (!enquiry) throw ApiError.notFound('Enquiry not found');

  return new ApiResponse(200, {}, 'Enquiry deleted successfully').send(res);
});

module.exports = {
  createEnquiry,
  getEnquiries,
  getEnquiryById,
  updateEnquiryStatus,
  assignCounsellor,
  addNote,
  deleteEnquiry,
};
