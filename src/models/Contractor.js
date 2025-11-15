// src/models/Contractor.js
const { DataTypes, Model } = require('sequelize');
const bcrypt = require('bcrypt');
const sequelize = require('../config/database');

class Contractor extends Model {
  // Compare password
  async validatePassword(password) {
    return bcrypt.compare(password, this.password);
  }
}

Contractor.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
      trim: true,
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: { isEmail: true },
    },

    phone: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    kyc_status: {
      type: DataTypes.ENUM('Pending', 'UnderReview', 'Approved', 'Blocked'),
      defaultValue: 'Pending',
    },

    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    joining_date: {
      type: DataTypes.DATEONLY,
      defaultValue: DataTypes.NOW,
    },

    // Soft Delete
    deletedAt: {
      type: DataTypes.DATE,
    },
  },
  {
    sequelize,
    modelName: 'Contractor',
    tableName: 'contractors',
    timestamps: true,
    paranoid: true, // Enables soft delete
    underscored: true,

    defaultScope: {
      attributes: { exclude: ['password'] },
    },

    scopes: {
      withPassword: {
        attributes: { include: ['password'] },
      },
    },

    indexes: [
      { unique: true, fields: ['email'] },
      { fields: ['phone'] },
      { fields: ['kyc_status'] },
    ],
  }
);

// -------------------------------------------------
// Password Hashing (Before Create & Update)
// -------------------------------------------------
Contractor.beforeCreate(async (contractor) => {
  contractor.password = await bcrypt.hash(contractor.password, 10);
});

Contractor.beforeUpdate(async (contractor) => {
  if (contractor.changed('password')) {
    contractor.password = await bcrypt.hash(contractor.password, 10);
  }
});

// -------------------------------------------------
// Associations (Called from models/index.js)
// -------------------------------------------------
Contractor.associate = (models) => {
  Contractor.hasMany(models.ContractorDocument, {
    foreignKey: 'contractor_id',
    as: 'documents',
  });

  Contractor.hasMany(models.ContractorService, {
    foreignKey: 'contractor_id',
    as: 'services',
  });
};

module.exports = Contractor;
