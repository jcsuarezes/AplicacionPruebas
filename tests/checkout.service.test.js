const checkoutService = require('../src/modules/checkout/checkout.service');
const cartService = require('../src/modules/cart/cart.service');

describe('checkout.service', () => {
  let session;

  beforeEach(() => {
    checkoutService.resetOrderCounter(1000);
    session = {
      user: { id: 1, username: 'demo', email: 'demo@prestashop.com' },
    };
  });

  test('confirma pedido con carrito válido', () => {
    cartService.addItem(session, 1, 1);

    const result = checkoutService.createOrder(session, 'Calle Demo 123');

    expect(result.success).toBe(true);
    expect(result.order.id).toBe(1001);
    expect(result.order.status).toBe('confirmed');
    expect(result.order.items).toHaveLength(1);
    expect(cartService.getCart(session).items).toHaveLength(0);
  });

  test('rechaza checkout con carrito vacío', () => {
    const result = checkoutService.createOrder(session, 'Calle Demo 123');

    expect(result.success).toBe(false);
    expect(result.error).toMatch(/vacío/i);
  });

  test('requiere dirección de envío', () => {
    cartService.addItem(session, 2, 1);

    const result = checkoutService.createOrder(session, '   ');

    expect(result.success).toBe(false);
    expect(result.error).toMatch(/dirección/i);
  });

  test('requiere usuario autenticado', () => {
    session.user = null;
    cartService.addItem(session, 2, 1);

    const result = checkoutService.createOrder(session, 'Calle Demo 123');

    expect(result.success).toBe(false);
    expect(result.error).toMatch(/sesión/i);
  });
});
