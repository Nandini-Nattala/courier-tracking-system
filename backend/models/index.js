const sequelize = require('../config/database');
const Shipment = require('./shipment');
const User = require('./user');

const db = {
  sequelize,
  Sequelize: sequelize.Sequelize,
  Shipment,
  User,
};

module.exports = db;
