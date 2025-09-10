const router = require('express').Router();
const products = require('../data/products');

// @route   GET /api/products
// @desc    Get all products
// @access  Public
router.get('/', (req, res) => {
  res.json(products);
});

// @route   GET /api/products/:id
// @desc    Get a single product by id
// @access  Public
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ msg: 'Product not found' });
  }
  res.json(product);
});

module.exports = router;
