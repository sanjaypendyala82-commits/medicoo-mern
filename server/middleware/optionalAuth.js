const jwt = require('jsonwebtoken');
const User = require('../models/User');

// For public GET routes that behave differently for logged-in admins
// (e.g. showing unpublished/draft items). Never throws — if there's no
// token, or it's invalid/expired, the request just proceeds as anonymous.
const attachUserIfPresent = async (req, res, next) => {
  let token;
  if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  } else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) return next();

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');
    if (user && user.isActive) {
      req.user = user;
    }
  } catch {
    // Invalid/expired token on a public route — ignore and continue as anonymous
  }
  next();
};

module.exports = attachUserIfPresent;
