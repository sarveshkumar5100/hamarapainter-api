
// Normal way of code
// const { Sequelize } = require('sequelize');
// require('dotenv').config();

// const sequelize = new Sequelize(
//   process.env.DB_NAME,
//   process.env.DB_USER,
//   process.env.DB_PASSWORD,
//   {
//     host: process.env.DB_HOST,
//     dialect: 'mysql',
//     logging: false,
//   }
// );

// module.exports = sequelize;

// src/config/database.js
const { Sequelize } = require('sequelize');
const logger = require('./logger'); // Use winston/pino for real projects
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    logging: (msg) => logger.info(msg), // log SQL queries
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  }
);

// Test the connection
const connectDB = async () => {
  try {
    await sequelize.authenticate();
    logger.info('✅ Database connected successfully.');
  } catch (error) {
    logger.error('❌ Unable to connect to the database:', error);
    process.exit(1); // Exit app if DB connection fails
  }
};

module.exports = { sequelize, connectDB };
