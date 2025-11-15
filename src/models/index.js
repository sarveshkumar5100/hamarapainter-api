// Normal way of code

// const sequelize = require('../config/database');
// const Contractor = require('./Contractor');
// const ContractorDocument = require('./ContractorDocument');
// const Service = require('./Service');
// const ContractorService = require('./ContractorService');

// // Define associations
// Contractor.hasMany(ContractorDocument, { foreignKey: 'contractor_id' });
// Contractor.hasMany(ContractorService, { foreignKey: 'contractor_id' });
// Service.hasMany(ContractorService, { foreignKey: 'service_id' });

// ContractorDocument.belongsTo(Contractor, { foreignKey: 'contractor_id' });
// ContractorService.belongsTo(Contractor, { foreignKey: 'contractor_id' });
// ContractorService.belongsTo(Service, { foreignKey: 'service_id' });

// module.exports = {
//   sequelize,
//   Contractor,
//   ContractorDocument,
//   Service,
//   ContractorService,
// };

//##################################################################################
// src/models/index.js
const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const logger = require('../config/logger');
const sequelize = require('../config/database');

const db = {};

// ------------------------------------
// Load all models dynamically
// ------------------------------------
const basename = path.basename(__filename);

fs.readdirSync(__dirname)
  .filter((file) => {
    return (
      file !== basename &&
      file.endsWith('.js') &&
      !file.includes('.test.js')
    );
  })
  .forEach((file) => {
    const modelDefiner = require(path.join(__dirname, file));
    const model = modelDefiner(sequelize, Sequelize.DataTypes);

    db[model.name] = model;
    logger.info(`📌 Loaded model: ${model.name}`);
  });

// ------------------------------------
// Run associations if defined
// ------------------------------------
Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
    logger.info(`🔗 Associated model: ${modelName}`);
  }
});

// ------------------------------------
// Export database object
// ------------------------------------
db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
