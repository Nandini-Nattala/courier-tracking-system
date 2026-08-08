const express = require('express');
const router = express.Router();
const shipmentController = require('../controllers/shipmentController');
const authMiddleware = require('../middleware/authMiddleware');

// Route for analytics statistics (must be defined BEFORE dynamic /:trackingId parameter)
router.get('/stats/summary', shipmentController.getAnalyticsStats);

// Base CRUD endpoints
router.post('/', authMiddleware, shipmentController.createShipment);
router.get('/', shipmentController.getAllShipments);
router.get('/:trackingId', shipmentController.getShipmentByTrackingId);
router.put('/:id', authMiddleware, shipmentController.updateShipmentStatus);
router.delete('/:id', authMiddleware, shipmentController.deleteShipment);

module.exports = router;
