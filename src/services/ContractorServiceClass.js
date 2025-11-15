// src/services/ContractorServiceClass.js
const ContractorRepository = require('../repositories/ContractorRepository');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const ApiError = require('../utils/ApiError');
const logger = require('../config/logger');
require('dotenv').config();

class ContractorServiceClass {
  /**
   * Register a new contractor and assign services
   * @param {Object} data
   * @returns {Object} contractor
   */
  async registerContractor(data) {
    try {
      // Hash password
      data.password = await bcrypt.hash(data.password, 10);

      // Use transaction to ensure atomicity
      const contractor = await ContractorRepository.createWithServices(
        {
          name: data.name,
          email: data.email,
          phone: data.phone,
          password: data.password,
          kyc_status: data.kyc_status || 'Pending',
          joining_date: data.joining_date,
        },
        data.services
      );

      return contractor;
    } catch (error) {
      logger.error('Contractor registration failed:', error.message);
      throw new ApiError(500, 'Unable to register contractor');
    }
  }

  /**
   * Login contractor and return JWT token
   * @param {String} email
   * @param {String} password
   * @returns {String} JWT token
   */
  async login(email, password) {
    try {
      const contractor = await ContractorRepository.findByEmail(email, true); // include password
      if (!contractor) throw new ApiError(404, 'Email not found');

      const valid = await bcrypt.compare(password, contractor.password);
      if (!valid) throw new ApiError(401, 'Invalid password');

      const payload = { id: contractor.id, role: 'contractor' };
      const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });

      return { token, contractor };
    } catch (error) {
      logger.error('Contractor login failed:', error.message);
      if (error instanceof ApiError) throw error;
      throw new ApiError(500, 'Login failed');
    }
  }

  /**
   * Fetch contractor details by ID
   * @param {Number} id
   */
  async getById(id) {
    try {
      const contractor = await ContractorRepository.findById(id);
      if (!contractor) throw new ApiError(404, 'Contractor not found');
      return contractor;
    } catch (error) {
      logger.error('Failed to fetch contractor by ID:', error.message);
      throw new ApiError(500, 'Unable to fetch contractor');
    }
  }

  // Additional methods (update, delete, list, assignServices) can be added here following same pattern
}

module.exports = new ContractorServiceClass();
