const { Op } = require('sequelize');
const { Shipment, sequelize } = require('../models');

// Helper to generate a unique tracking ID if not provided
const generateTrackingId = () => {
  const prefix = 'TRK';
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${timestamp}-${random}`;
};

// Create a new shipment
exports.createShipment = async (req, res, next) => {
  try {
    const {
      tracking_id,
      sender_name,
      sender_address,
      receiver_name,
      receiver_address,
      shipment_date,
      delivery_status,
    } = req.body;

    const trkId = tracking_id ? tracking_id.trim() : generateTrackingId();

    // Check if tracking ID already exists
    const existing = await Shipment.findOne({ where: { tracking_id: trkId } });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: `Shipment with Tracking ID ${trkId} already exists.`,
      });
    }

    const shipment = await Shipment.create({
      tracking_id: trkId,
      sender_name,
      sender_address,
      receiver_name,
      receiver_address,
      shipment_date: shipment_date || new Date(),
      delivery_status: delivery_status || 'Pending',
    });

    return res.status(201).json({
      success: true,
      message: 'Shipment created successfully',
      data: shipment,
    });
  } catch (error) {
    next(error);
  }
};

// Get all shipments with sorting, filtering, searching, and pagination
exports.getAllShipments = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = '',
      status = '',
      sort = 'created_at',
      order = 'DESC',
    } = req.query;

    const offset = (page - 1) * limit;
    const whereClause = {};

    // Filter by delivery status
    if (status) {
      whereClause.delivery_status = status;
    }

    // Search query on tracking_id, sender_name, or receiver_name
    if (search) {
      whereClause[Op.or] = [
        { tracking_id: { [Op.like]: `%${search}%` } },
        { sender_name: { [Op.like]: `%${search}%` } },
        { receiver_name: { [Op.like]: `%${search}%` } },
      ];
    }

    // Determine ordering
    const validFields = [
      'id',
      'tracking_id',
      'sender_name',
      'receiver_name',
      'shipment_date',
      'delivery_status',
      'created_at',
      'updated_at',
    ];
    const sortBy = validFields.includes(sort) ? sort : 'created_at';
    const sortOrder = ['ASC', 'DESC'].includes(order.toUpperCase()) ? order.toUpperCase() : 'DESC';

    const { count, rows } = await Shipment.findAndCountAll({
      where: whereClause,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [[sortBy, sortOrder]],
    });

    return res.status(200).json({
      success: true,
      data: rows,
      pagination: {
        totalItems: count,
        totalPages: Math.ceil(count / limit),
        currentPage: parseInt(page),
        limit: parseInt(limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get single shipment details by tracking ID (or fallback to database primary key ID)
exports.getShipmentByTrackingId = async (req, res, next) => {
  try {
    const { trackingId } = req.params;

    let shipment = await Shipment.findOne({
      where: { tracking_id: trackingId },
    });

    // Fallback: search by PK ID if trackingId is numeric
    if (!shipment && /^\d+$/.test(trackingId)) {
      shipment = await Shipment.findByPk(trackingId);
    }

    if (!shipment) {
      return res.status(404).json({
        success: false,
        message: `Shipment with identifier ${trackingId} not found.`,
      });
    }

    return res.status(200).json({
      success: true,
      data: shipment,
    });
  } catch (error) {
    next(error);
  }
};

// Update shipment status
exports.updateShipmentStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { delivery_status } = req.body;

    const validStatuses = ['Pending', 'Picked Up', 'In Transit', 'Out For Delivery', 'Delivered'];
    if (!delivery_status || !validStatuses.includes(delivery_status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid delivery status. Must be one of: ${validStatuses.join(', ')}`,
      });
    }

    const shipment = await Shipment.findByPk(id);
    if (!shipment) {
      return res.status(404).json({
        success: false,
        message: 'Shipment not found.',
      });
    }

    shipment.delivery_status = delivery_status;
    await shipment.save();

    return res.status(200).json({
      success: true,
      message: `Shipment status updated to ${delivery_status} successfully`,
      data: shipment,
    });
  } catch (error) {
    next(error);
  }
};

// Delete shipment
exports.deleteShipment = async (req, res, next) => {
  try {
    const { id } = req.params;

    const shipment = await Shipment.findByPk(id);
    if (!shipment) {
      return res.status(404).json({
        success: false,
        message: 'Shipment not found.',
      });
    }

    await shipment.destroy();

    return res.status(200).json({
      success: true,
      message: 'Shipment deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// Get stats & analytics details for dashboards
exports.getAnalyticsStats = async (req, res, next) => {
  try {
    // 1. Status aggregates
    const statusCounts = await Shipment.findAll({
      attributes: [
        'delivery_status',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count'],
      ],
      group: ['delivery_status'],
    });

    const counts = {
      Total: 0,
      Pending: 0,
      'Picked Up': 0,
      'In Transit': 0,
      'Out For Delivery': 0,
      Delivered: 0,
    };

    statusCounts.forEach((item) => {
      const status = item.getDataValue('delivery_status');
      const count = parseInt(item.getDataValue('count') || 0);
      counts[status] = count;
      counts.Total += count;
    });

    // 2. Monthly aggregates (grouping by year-month)
    // MySQL specific DATE_FORMAT. Fallback to extracting month if SQL is different.
    const monthlyShipments = await Shipment.findAll({
      attributes: [
        [sequelize.fn('DATE_FORMAT', sequelize.col('shipment_date'), '%Y-%m'), 'month'],
        [sequelize.fn('COUNT', sequelize.col('id')), 'count'],
      ],
      group: [sequelize.fn('DATE_FORMAT', sequelize.col('shipment_date'), '%Y-%m')],
      order: [[sequelize.literal('month'), 'ASC']],
      limit: 12,
    });

    // Formatted monthly data
    const monthlyData = monthlyShipments.map((item) => {
      const rawMonth = item.getDataValue('month');
      // Format to readable, e.g. "Jan 2026"
      let formattedMonth = rawMonth;
      if (rawMonth) {
        const [year, monthNum] = rawMonth.split('-');
        const date = new Date(year, monthNum - 1);
        formattedMonth = date.toLocaleString('en-US', { month: 'short', year: 'numeric' });
      }
      return {
        month: formattedMonth,
        count: parseInt(item.getDataValue('count') || 0),
      };
    });

    // 3. Success rate = Delivered / (Total - Pending)
    const activeTotal = counts.Total - counts.Pending;
    const successRate = activeTotal > 0 ? Math.round((counts.Delivered / counts.Total) * 100) : 0;

    // 4. Recent shipments limit 5
    const recentShipments = await Shipment.findAll({
      limit: 5,
      order: [['created_at', 'DESC']],
    });

    return res.status(200).json({
      success: true,
      data: {
        statusDistribution: [
          { name: 'Pending', value: counts.Pending },
          { name: 'Picked Up', value: counts['Picked Up'] },
          { name: 'In Transit', value: counts['In Transit'] },
          { name: 'Out For Delivery', value: counts['Out For Delivery'] },
          { name: 'Delivered', value: counts.Delivered },
        ],
        summary: counts,
        monthlyTrends: monthlyData,
        successRate,
        recentActivity: recentShipments,
      },
    });
  } catch (error) {
    next(error);
  }
};
