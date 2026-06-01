const { Sequelize } = require('sequelize');
const mysql = require('mysql2/promise');
require('dotenv').config();

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'courier_db',
};

// Autocreate helper running raw connection query
const ensureDatabaseExists = async () => {
  try {
    const connection = await mysql.createConnection({
      host: dbConfig.host,
      port: dbConfig.port,
      user: dbConfig.user,
      password: dbConfig.password,
    });
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbConfig.database}\`;`);
    await connection.end();
    console.log(`✔ Checked/Created database "${dbConfig.database}" successfully.`);
  } catch (error) {
    console.error(`❌ Pre-database check failed:`, error.message);
    throw error; // Rethrow to halt execution
  }
};

// Initialize Sequelize connection
const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.user,
  dbConfig.password,
  {
    host: dbConfig.host,
    port: dbConfig.port,
    dialect: 'mysql',
    logging: false, // Set to console.log to debug query logs
    define: {
      timestamps: true,
      underscored: true, // Use snake_case for fields in database
    },
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  }
);

// Bind the auto-create function to the exported instance
sequelize.ensureDatabaseExists = ensureDatabaseExists;

module.exports = sequelize;
