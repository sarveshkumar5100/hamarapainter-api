const { createLogger, format, transports } = require('winston');
require('winston-daily-rotate-file'); // optional for log rotation
const path = require('path');

// Custom format for console
const consoleFormat = format.combine(
  format.colorize(),
  format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  format.printf(
    ({ timestamp, level, message, stack }) =>
      stack
        ? `${timestamp} [${level}]: ${message} - ${stack}`
        : `${timestamp} [${level}]: ${message}`
  )
);

// Custom format for file (JSON structured)
const fileFormat = format.combine(
  format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  format.errors({ stack: true }), // log full stack trace
  format.json()
);

const logger = createLogger({
  level: 'info', // default log level
  format: fileFormat,
  transports: [
    // Console transport (development)
    new transports.Console({
      format: consoleFormat,
      level: 'debug', // show debug in console
    }),
    // Error log file
    new transports.File({
      filename: path.join(__dirname, '../logs/error.log'),
      level: 'error',
    }),
    // Combined log file
    new transports.File({
      filename: path.join(__dirname, '../logs/combined.log'),
      level: 'info',
    }),
    // Optional: daily rotated logs
    new transports.DailyRotateFile({
      filename: path.join(__dirname, '../logs/%DATE%-application.log'),
      datePattern: 'YYYY-MM-DD',
      zippedArchive: true,
      maxSize: '20m',
      maxFiles: '14d', // keep logs for 14 days
    }),
  ],
  exitOnError: false, // do not exit on handled exceptions
});

// Stream object for morgan or express access logs
logger.stream = {
  write: function (message) {
    logger.info(message.trim());
  },
};

module.exports = logger;
