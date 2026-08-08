const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'logisaas_jwt_secret_key_2026';

module.exports = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. Administrator session token required.',
      });
    }

    const token = authHeader.split(' ')[1];
    
    // Verify token
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
      if (err) {
        return res.status(401).json({
          success: false,
          message: 'Session expired or invalid token. Please log in again.',
        });
      }

      // Attach decoded payload to request
      req.user = decoded;
      next();
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to process authentication credentials.',
    });
  }
};
