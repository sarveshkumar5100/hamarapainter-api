// src/middlewares/validationMiddleware.js
const ApiError = require('../utils/ApiError');
const logger = require('../config/logger');

/**
 * Validation middleware using Joi schema
 * @param {Object} schema - Joi validation schema
 */
const validationMiddleware = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
      const message = error.details.map((d) => d.message).join(', ');
      logger.warn(`Validation failed: ${message}`);
      return next(new ApiError(400, message));
    }
    next();
  };
};

module.exports = validationMiddleware;
