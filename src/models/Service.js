// src/models/Service.js
const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');

class Service extends Model {}

Service.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      trim: true,
    },

    slug: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    // Soft Delete Column
    deletedAt: {
      type: DataTypes.DATE,
    },
  },
  {
    sequelize,
    modelName: 'Service',
    tableName: 'services',
    timestamps: true,
    paranoid: true, // Enables soft delete
    underscored: true,

    defaultScope: {
      attributes: { exclude: ['deletedAt'] },
    },

    scopes: {
      withDeleted: {
        paranoid: false,
      },
    },

    indexes: [
      { unique: true, fields: ['name'] },
      { unique: true, fields: ['slug'] },
    ],
  }
);

// -----------------------------------------------
// Hooks for Auto Slug Creation
// -----------------------------------------------
Service.beforeCreate((service) => {
  service.slug = service.name
    .toLowerCase()
    .replace(/ /g, '-')
    .replace(/[^\w-]+/g, '');
});

Service.beforeUpdate((service) => {
  if (service.changed('name')) {
    service.slug = service.name
      .toLowerCase()
      .replace(/ /g, '-')
      .replace(/[^\w-]+/g, '');
  }
});

// -----------------------------------------------
// Associations (called from models/index.js)
// -----------------------------------------------
Service.associate = (models) => {
  Service.hasMany(models.ContractorService, {
    foreignKey: 'service_id',
    as: 'contractor_services',
  });
};

module.exports = Service;
