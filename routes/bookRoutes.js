const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const { verifyToken, verifyAdmin } = require('../middleware/auth');

// Public routes
router.get('/', bookController.getBooks);
router.get('/bestsellers', bookController.getBestSellers); // Must be before /:id
router.get('/:id', bookController.getBookById);

// Admin only routes
router.post('/', verifyToken, verifyAdmin, bookController.createBook);
router.put('/:id', verifyToken, verifyAdmin, bookController.updateBook);
router.delete('/:id', verifyToken, verifyAdmin, bookController.deleteBook);

module.exports = router;
