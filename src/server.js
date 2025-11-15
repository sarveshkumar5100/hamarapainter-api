// src/server.js
require('dotenv').config();
const app = require('./app');
const { sequelize } = require('./models');
const logger = require('./config/logger');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    logger.info('🔄 Testing database connection...');

    await sequelize.authenticate();
    logger.info('✅ Database connected successfully.');

    const server = app.listen(PORT, () => {
      logger.info(`🚀 Server running at http://localhost:${PORT}`);
    });

    // Graceful Shutdown
    const shutdown = () => {
      logger.info('🔻 Shutting down gracefully...');
      server.close(() => {
        logger.info('💤 HTTP server closed.');
        sequelize.close().then(() => {
          logger.info('📦 Database connection closed.');
          process.exit(0);
        });
      });
    };

    process.on('SIGTERM', shutdown);
    process.on('SIGINT', shutdown);

    // Handle unexpected errors
    process.on('unhandledRejection', (err) => {
      logger.error('❌ Unhandled Promise Rejection:', err);
      shutdown();
    });

    process.on('uncaughtException', (err) => {
      logger.error('❌ Uncaught Exception:', err);
      shutdown();
    });

  } catch (error) {
    logger.error('❌ Database connection failed:', error);
    process.exit(1); // Stop app if DB is not connected
  }
};

startServer();
