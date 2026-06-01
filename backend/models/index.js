const sequelize = require('../config/database');
const Shipment = require('./shipment');

const db = {
  sequelize,
  Sequelize: sequelize.Sequelize,
  Shipment,
};

module.exports = db;
