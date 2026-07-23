const cartService = require('../src/modules/cart/cart.service');

describe('cart.service', () => {
  let session;

  beforeEach(() => {
    session = {};
  });

  test('inicia un carrito vacío', () => {
    const cart = cartService.getCart(session);

    expect(cart.items).toEqual([]);
    expect(cart.total).toBe(0);
  });

  test('agrega productos y calcula total', () => {
    const result = cartService.addItem(session, 1, 2);

    expect(result.success).toBe(true);
    expect(result.cart.items).toHaveLength(1);
    expect(result.cart.items[0].quantity).toBe(2);
    expect(result.cart.total).toBeCloseTo(47.8);
  });

  test('incrementa cantidad si el producto ya existe', () => {
    cartService.addItem(session, 1, 1);
    const result = cartService.addItem(session, 1, 1);

    expect(result.cart.items).toHaveLength(1);
    expect(result.cart.items[0].quantity).toBe(2);
  });

  test('elimina productos del carrito', () => {
    cartService.addItem(session, 1, 1);
    cartService.addItem(session, 2, 1);

    const result = cartService.removeItem(session, 1);

    expect(result.success).toBe(true);
    expect(result.cart.items).toHaveLength(1);
    expect(result.cart.items[0].productId).toBe(2);
  });

  test('rechaza productos inexistentes', () => {
    const result = cartService.addItem(session, 999, 1);

    expect(result.success).toBe(false);
    expect(result.error).toMatch(/no encontrado/i);
  });
});
