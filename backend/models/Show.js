const Sequelize = require('sequelize');
const sequelize = require('../config/db');

const Show = sequelize.define('shows', {
  id: {
    type: Sequelize.STRING,
    primaryKey: true,
    allowNull: false,
    unique: true,
  },
  title: {
    type: Sequelize.TEXT,
    allowNull: false,
  },
  is_adult: {
    type: Sequelize.BOOLEAN,
    allowNull: false,
    default: 0,
  },
  year: {
    type: Sequelize.NUMBER,
    allowNull: false,
  },
  createdAt: {
    type: Sequelize.DATE,
    default: Sequelize.DATE.now,
  },
  updatedAt: {
    type: Sequelize.DATE,
    default: Sequelize.DATE.now,
  },

});

module.exports = Show;