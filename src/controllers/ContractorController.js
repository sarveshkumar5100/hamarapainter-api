// src/controllers/ContractorController.js
const ContractorServiceClass = require('../services/ContractorServiceClass');
const ApiError = require('../utils/ApiError');

class ContractorController {
  /**
   * Register a new contractor
   */
  async register(req, res, next) {
    try {
      const contractor = await ContractorServiceClass.registerContractor(req.body);

      res.status(201).json({
        success: true,
        message: 'Contractor registered successfully',
        data: contractor,
      });
    } catch (err) {
      next(err); // handled by centralized errorHandler middleware
    }
  }

  /**
   * Contractor login
   */
  async login(req, res, next) {
    try {
      const { token, contractor } = await ContractorServiceClass.login(
        req.body.email,
        req.body.password
      );

      res.status(200).json({
        success: true,
        message: 'Login successful',
        token,
        data: contractor,
      });
    } catch (err) {
      next(err); // handled by centralized errorHandler middleware
    }
  }

  /**
   * Fetch contractor profile
   */
  async profile(req, res, next) {
    try {
      const contractor = await ContractorServiceClass.getById(req.user.id);
      res.status(200).json({
        success: true,
        data: contractor,
      });
    } catch (err) {
      next(err);
    }
  }

  // Future methods: update, delete, list, assignServices, etc.
}

module.exports = new ContractorController();
