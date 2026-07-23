const express = require('express');
const { getAllProducts, getProductById } = require('../../data/products');

const router = express.Router();

router.get('/', (_req, res) => {
  res.json(getAllProducts());
});

router.get('/:id', (req, res) => {
  const product = getProductById(req.params.id);

  if (!product) {
    return res.status(404).json({ error: 'Producto no encontrado.' });
  }

  return res.json(product);
});

module.exports = router;
