const express = require('express');
const { requireAuth } = require('../../middleware/auth');
const checkoutService = require('./checkout.service');

const router = express.Router();

router.post('/', requireAuth, (req, res) => {
  const { shippingAddress } = req.body;
  const result = checkoutService.createOrder(req.session, shippingAddress);

  if (!result.success) {
    return res.status(400).json(result);
  }

  return res.status(201).json(result);
});

module.exports = router;
