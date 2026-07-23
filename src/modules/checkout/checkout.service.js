const cartService = require('../cart/cart.service');

let orderCounter = 1000;

function createOrder(session, shippingAddress) {
  const user = session.user;
  const cart = cartService.getCart(session);

  if (!user) {
    return { success: false, error: 'Debe iniciar sesión para confirmar el pedido.' };
  }

  if (!shippingAddress || !shippingAddress.trim()) {
    return { success: false, error: 'La dirección de envío es obligatoria.' };
  }

  if (cart.items.length === 0) {
    return { success: false, error: 'El carrito está vacío.' };
  }

  orderCounter += 1;

  const order = {
    id: orderCounter,
    userId: user.id,
    username: user.username,
    items: cart.items.map((item) => ({ ...item })),
    total: cart.total,
    shippingAddress: shippingAddress.trim(),
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  };

  cartService.clearCart(session);

  return { success: true, order };
}

function resetOrderCounter(value = 1000) {
  orderCounter = value;
}

module.exports = {
  createOrder,
  resetOrderCounter,
};
