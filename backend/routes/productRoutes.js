const express = require('express');
const router = express.Router();
const {
  createProduct,
  getProducts,
  getProductById,
} = require('../controllers/productController');
const { protect, admin } = require('../middleware/auth');

router.post('/', protect, admin, createProduct);
router.get('/', getProducts);
router.get('/:id', getProductById);

module.exports = router;