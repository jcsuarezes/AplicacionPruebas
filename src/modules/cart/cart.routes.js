const express = require('express');
const { requireAuth } = require('../../middleware/auth');
const cartService = require('./cart.service');

const router = express.Router();

router.get('/', requireAuth, (req, res) => {
  const cart = cartService.getCart(req.session);
  res.json(cart);
});

router.post('/add', requireAuth, (req, res) => {
  const { productId, quantity } = req.body;
  const result = cartService.addItem(req.session, productId, quantity);

  if (!result.success) {
    return res.status(400).json(result);
  }

  return res.json(result);
});

router.delete('/:productId', requireAuth, (req, res) => {
  const result = cartService.removeItem(req.session, req.params.productId);

  if (!result.success) {
    return res.status(404).json(result);
  }

  return res.json(result);
});

module.exports = router;
