// src/middlewares/auth.js
const jwt = require('jsonwebtoken');
const logger = require('../config/logger');
const ApiError = require('../utils/ApiError'); // custom error class

require('dotenv').config();

/**
 * Middleware to protect routes and verify JWT token
 */
const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(new ApiError(401, 'Access denied. No token provided.'));
    }

    const token = authHeader.split(' ')[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user info to request object
    req.user = decoded;

    next();
  } catch (err) {
    logger.error('JWT Authentication Error:', err.message);
    return next(new ApiError(401, 'Invalid or expired token.'));
  }
};

module.exports = authenticate;
