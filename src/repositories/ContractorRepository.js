// const { Contractor, ContractorService } = require('../models');

// class ContractorRepository {
//   async createContractor(data) {
//     return Contractor.create(data);
//   }

//   async assignServices(contractorId, serviceIds) {
//     const records = serviceIds.map(id => ({ contractor_id: contractorId, service_id: id }));
//     return ContractorService.bulkCreate(records);
//   }

//   async findByEmail(email) {
//     return Contractor.findOne({ where: { email } });
//   }
// }

// module.exports = new ContractorRepository();

// src/repositories/ContractorRepository.js
const { Contractor, ContractorService, sequelize } = require('../models');
const logger = require('../config/logger');
const ApiError = require('../utils/ApiError');

class ContractorRepository {
  /**
   * Create a contractor with optional transaction
   * @param {Object} data - Contractor data
   * @param {Object} [transaction] - Sequelize transaction
   */
  async createContractor(data, transaction = null) {
    try {
      const contractor = await Contractor.create(data, { transaction });
      return contractor;
    } catch (error) {
      logger.error('Failed to create contractor:', error.message);
      throw new ApiError(500, 'Unable to create contractor');
    }
  }

  /**
   * Assign multiple services to a contractor
   * @param {Number} contractorId
   * @param {Number[]} serviceIds
   * @param {Object} [transaction] - Sequelize transaction
   */
  async assignServices(contractorId, serviceIds, transaction = null) {
    if (!serviceIds || !serviceIds.length) return;

    const records = serviceIds.map((id) => ({
      contractor_id: contractorId,
      service_id: id,
    }));

    try {
      return await ContractorService.bulkCreate(records, { transaction });
    } catch (error) {
      logger.error('Failed to assign services:', error.message);
      throw new ApiError(500, 'Unable to assign services to contractor');
    }
  }

  /**
   * Find contractor by email
   * @param {String} email
   * @param {Boolean} withPassword
   */
  async findByEmail(email, withPassword = false) {
    try {
      return Contractor.scope(withPassword ? 'withPassword' : null).findOne({
        where: { email },
      });
    } catch (error) {
      logger.error('Failed to find contractor by email:', error.message);
      throw new ApiError(500, 'Unable to fetch contractor');
    }
  }

  /**
   * Create contractor + assign services in a single transaction
   * @param {Object} contractorData
   * @param {Number[]} serviceIds
   */
  async createWithServices(contractorData, serviceIds) {
    return sequelize.transaction(async (transaction) => {
      const contractor = await this.createContractor(contractorData, transaction);
      await this.assignServices(contractor.id, serviceIds, transaction);
      return contractor;
    });
  }
}

module.exports = new ContractorRepository();
