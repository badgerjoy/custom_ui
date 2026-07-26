
// server/models/ContactFormEntry.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database.js');

const ContactFormEntry = sequelize.define('ContactFormEntry', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      isEmail: true,
    },
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
});

module.exports = ContactFormEntry;

