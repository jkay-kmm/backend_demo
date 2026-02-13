const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { verifyToken, verifyAdmin } = require('../middleware/auth');

// Admin routes (must come before /:id routes)
router.get('/admin/all', verifyToken, verifyAdmin, orderController.getAllOrders);
router.get('/admin/stats', verifyToken, verifyAdmin, orderController.getOrderStats);
router.put('/:id/status', verifyToken, verifyAdmin, orderController.updateOrderStatus);

// User routes
router.post('/', verifyToken, orderController.createOrder);
router.get('/my-orders', verifyToken, orderController.getMyOrders);
router.get('/:id', verifyToken, orderController.getOrderById);

module.exports = router;
