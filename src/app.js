const express = require('express');
const session = require('express-session');
const path = require('path');

const loginRoutes = require('./modules/login/login.routes');
const cartRoutes = require('./modules/cart/cart.routes');
const checkoutRoutes = require('./modules/checkout/checkout.routes');
const productsRoutes = require('./modules/products/products.routes');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: 'pruebas-compras-secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 4,
    },
  })
);

app.use(express.static(path.join(__dirname, '../public')));

app.use('/api/auth', loginRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/checkout', checkoutRoutes);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', app: 'PruebasCompras' });
});

module.exports = app;
