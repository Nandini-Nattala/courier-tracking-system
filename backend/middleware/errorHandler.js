module.exports = (err, req, res, next) => {
  console.error('Error caught in global handler:', err);

  // Sequelize validation error
  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({
      success: false,
      message: err.errors ? err.errors.map(e => e.message).join(', ') : err.message,
    });
  }

  // Sequelize foreign key/constraint error
  if (err.name === 'SequelizeDatabaseError') {
    return res.status(400).json({
      success: false,
      message: 'Database query execution failure: ' + err.message,
    });
  }

  // General server error
  return res.status(err.status || 500).json({
    success: false,
    message: err.message || 'An internal server error occurred',
  });
};
