async function loadCheckout() {
  const container = document.getElementById('checkout-content');

  try {
    const cart = await apiRequest('/api/cart');

    if (cart.items.length === 0) {
      container.innerHTML = `
        <p>No hay productos para confirmar.</p>
        <a href="/">Volver al catálogo</a>
      `;
      return;
    }

    container.innerHTML = `
      <h2>Resumen del pedido</h2>
      <ul>
        ${cart.items
          .map(
            (item) =>
              `<li>${item.name} x${item.quantity} - ${formatPrice(item.price * item.quantity)}</li>`
          )
          .join('')}
      </ul>
      <p><strong>Total: ${formatPrice(cart.total)}</strong></p>
      <form id="checkout-form">
        <div class="form-group">
          <label for="shippingAddress">Dirección de envío</label>
          <textarea id="shippingAddress" name="shippingAddress" rows="3" required></textarea>
        </div>
        <button class="btn btn-primary" type="submit">Confirmar pedido</button>
      </form>
    `;

    document.getElementById('checkout-form').addEventListener('submit', confirmOrder);
  } catch (error) {
    if (error.message.includes('sesión')) {
      showAlert('alert-container', 'Debes iniciar sesión para checkout.', 'info');
      setTimeout(() => {
        window.location.href = '/login.html';
      }, 1200);
      container.innerHTML = '';
      return;
    }

    showAlert('alert-container', error.message);
  }
}

async function confirmOrder(event) {
  event.preventDefault();
  clearAlert('alert-container');

  const shippingAddress = document.getElementById('shippingAddress').value;

  try {
    const result = await apiRequest('/api/checkout', {
      method: 'POST',
      body: JSON.stringify({ shippingAddress }),
    });

    document.getElementById('checkout-content').innerHTML = `
      <div class="alert alert-success">
        Pedido #${result.order.id} confirmado por ${formatPrice(result.order.total)}.
      </div>
      <p>Dirección: ${result.order.shippingAddress}</p>
      <a class="btn btn-primary" href="/">Volver al inicio</a>
    `;
  } catch (error) {
    showAlert('alert-container', error.message);
  }
}

document.addEventListener('DOMContentLoaded', loadCheckout);
