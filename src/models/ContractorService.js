// src/models/ContractorService.js
const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');

class ContractorService extends Model {}

ContractorService.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    contractor_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    service_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    start_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },

    end_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },

    deletedAt: {
      type: DataTypes.DATE,
    },
  },
  {
    sequelize,
    modelName: 'ContractorService',
    tableName: 'contractor_services',
    timestamps: true,
    paranoid: true, // soft delete
    underscored: true,

    indexes: [
      { fields: ['contractor_id'] },
      { fields: ['service_id'] },
      { unique: true, fields: ['contractor_id', 'service_id'] },
    ],

    defaultScope: {
      attributes: { exclude: ['deletedAt'] },
    },

    scopes: {
      withDeleted: {
        paranoid: false,
      },
    },
  }
);

// -----------------------------------------------
// Associations (called from models/index.js)
// -----------------------------------------------
ContractorService.associate = (models) => {
  ContractorService.belongsTo(models.Contractor, {
    foreignKey: 'contractor_id',
    as: 'contractor',
  });

  ContractorService.belongsTo(models.Service, {
    foreignKey: 'service_id',
    as: 'service',
  });
};

module.exports = ContractorService;
