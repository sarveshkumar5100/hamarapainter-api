// src/app.js
require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const routes = require('./routes');
const errorHandler = require('./middlewares/errorHandler');
const logger = require('./config/logger');

const app = express();

// -------------------------------------------------
// 1. Security Middlewares
// -------------------------------------------------
app.use(helmet()); // Security headers
app.use(cors());   // Allow cross-origin (configure if needed)

// -------------------------------------------------
// 2. Body Parser
// -------------------------------------------------
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// -------------------------------------------------
// 3. Rate Limiting (protect API from abuse)
// -------------------------------------------------
app.use('/api', rateLimit({
  windowMs: 10 * 60 * 1000, // 10 mins
  max: 1000,                // limit per IP
  message: 'Too many requests, try again later.'
}));

// -------------------------------------------------
// 4. Logging (use morgan + winston)
// -------------------------------------------------
app.use(
  morgan('combined', {
    stream: {
      write: (message) => logger.http(message.trim()),
    },
  })
);

// -------------------------------------------------
// 5. Routes
// -------------------------------------------------
app.use('/api', routes);

// -------------------------------------------------
// 6. Health Check Route
// -------------------------------------------------
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
  });
});

// -------------------------------------------------
// 7. Custom Error Handler (centralized)
// -------------------------------------------------
app.use(errorHandler);

module.exports = app;
