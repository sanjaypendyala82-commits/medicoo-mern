const { validationResult } = require('express-validator');
const ApiError = require('../utils/ApiError');

// Runs after an array of express-validator checks; throws a formatted ApiError on failure
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const formatted = {};
    errors.array().forEach((err) => {
      formatted[err.path] = err.msg;
    });
    throw ApiError.badRequest('Validation failed', formatted);
  }
  next();
};

module.exports = validate;
