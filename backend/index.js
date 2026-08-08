const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { sequelize } = require('./models');
const shipmentRoutes = require('./routes/shipmentRoutes');
const authRoutes = require('./routes/authRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*', // Allow all origins for development ease. Customize for production.
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy', timestamp: new Date() });
});

// Routes
app.use('/api/shipments', shipmentRoutes);
app.use('/api/auth', authRoutes);

// Global Error Handler
app.use(errorHandler);

// Database Sync and Server Startup
const startServer = async () => {
  try {
    // Ensure database exists
    await sequelize.ensureDatabaseExists();

    // Test the database connection
    await sequelize.authenticate();
    console.log('✔ MySQL Database connection established successfully.');

    // Sync database models (creates table if not exists, updates table if schema changed)
    await sequelize.sync({ alter: true });
    console.log('✔ Database models synchronized.');

    // Start listening
    app.listen(PORT, () => {
      console.log(`✔ Express server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('❌ Unable to connect to the database or start server:', error);
    process.exit(1);
  }
};

startServer();
