// src/models/ContractorDocument.js
const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');

class ContractorDocument extends Model {}

ContractorDocument.init(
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

    document_type: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    document_url: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isUrl: true, // ensures a valid URL
      },
    },

    uploaded_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },

    deletedAt: {
      type: DataTypes.DATE,
    },
  },
  {
    sequelize,
    modelName: 'ContractorDocument',
    tableName: 'contractor_documents',
    timestamps: true,
    paranoid: true, // soft delete
    underscored: true,

    indexes: [
      { fields: ['contractor_id'] },
      { fields: ['document_type'] },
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
ContractorDocument.associate = (models) => {
  ContractorDocument.belongsTo(models.Contractor, {
    foreignKey: 'contractor_id',
    as: 'contractor',
  });
};

module.exports = ContractorDocument;
