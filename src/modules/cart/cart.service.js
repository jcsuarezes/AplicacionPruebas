const { getProductById } = require('../../data/products');

function createEmptyCart() {
  return { items: [], total: 0 };
}

function calculateTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function getCart(session) {
  if (!session.cart) {
    session.cart = createEmptyCart();
  }

  return session.cart;
}

function addItem(session, productId, quantity = 1) {
  const product = getProductById(productId);

  if (!product) {
    return { success: false, error: 'Producto no encontrado.' };
  }

  const qty = Number(quantity);

  if (!Number.isInteger(qty) || qty < 1) {
    return { success: false, error: 'La cantidad debe ser un entero mayor a 0.' };
  }

  const cart = getCart(session);
  const existingItem = cart.items.find((item) => item.productId === product.id);

  if (existingItem) {
    existingItem.quantity += qty;
  } else {
    cart.items.push({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: qty,
    });
  }

  cart.total = calculateTotal(cart.items);

  return { success: true, cart };
}

function removeItem(session, productId) {
  const cart = getCart(session);
  const initialLength = cart.items.length;

  cart.items = cart.items.filter((item) => item.productId !== Number(productId));

  if (cart.items.length === initialLength) {
    return { success: false, error: 'Producto no está en el carrito.' };
  }

  cart.total = calculateTotal(cart.items);

  return { success: true, cart };
}

function clearCart(session) {
  session.cart = createEmptyCart();
  return session.cart;
}

module.exports = {
  createEmptyCart,
  calculateTotal,
  getCart,
  addItem,
  removeItem,
  clearCart,
};
