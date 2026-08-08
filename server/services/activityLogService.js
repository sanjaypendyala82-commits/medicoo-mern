const ActivityLog = require('../models/ActivityLog');

const logActivity = async ({ user, action, entityType, entityId, description, ipAddress }) => {
  try {
    await ActivityLog.create({ user, action, entityType, entityId, description, ipAddress });
  } catch (err) {
    // Logging failures should never break the primary request
    console.error(`[ActivityLog] Failed to record activity: ${err.message}`);
  }
};

module.exports = { logActivity };
