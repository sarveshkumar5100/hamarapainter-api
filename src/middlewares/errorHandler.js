// src/middlewares/errorHandler.js
const logger = require('../config/logger');
const ApiError = require('../utils/ApiError');

/**
 * Centralized error handler
 */
const errorHandler = (err, req, res, next) => {
  // If error is not an instance of ApiError, make it 500
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  // Log full stack in development
  if (process.env.NODE_ENV !== 'production') {
    logger.error(err.stack);
  } else {
    logger.error(`${statusCode} - ${message}`);
  }

  res.status(statusCode).json({
    success: false,
    message,
    errors: err.errors || null, // optional detailed errors
  });
};

module.exports = errorHandler;
