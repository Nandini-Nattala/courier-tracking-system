const express = require('express');
const router = express.Router();
const shipmentController = require('../controllers/shipmentController');

// Route for analytics statistics (must be defined BEFORE dynamic /:trackingId parameter)
router.get('/stats/summary', shipmentController.getAnalyticsStats);

// Base CRUD endpoints
router.post('/', shipmentController.createShipment);
router.get('/', shipmentController.getAllShipments);
router.get('/:trackingId', shipmentController.getShipmentByTrackingId);
router.put('/:id', shipmentController.updateShipmentStatus);
router.delete('/:id', shipmentController.deleteShipment);

module.exports = router;
