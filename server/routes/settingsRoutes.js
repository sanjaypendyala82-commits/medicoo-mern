const express = require('express');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const Settings = require('../models/Settings');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// GET /api/v1/settings — public (site-wide config for footer, contact info, etc.)
router.get(
  '/',
  asyncHandler(async (req, res) => {
    let settings = await Settings.findOne();
    if (!settings) settings = await Settings.create({});
    return new ApiResponse(200, { settings }, 'Settings retrieved').send(res);
  })
);

// PUT /api/v1/settings — Super Admin only
router.put(
  '/',
  protect,
  authorize('Super Admin'),
  asyncHandler(async (req, res) => {
    const settings = await Settings.findOneAndUpdate({}, req.body, {
      new: true,
      upsert: true,
      runValidators: true,
    });
    return new ApiResponse(200, { settings }, 'Settings updated successfully').send(res);
  })
);

module.exports = router;
