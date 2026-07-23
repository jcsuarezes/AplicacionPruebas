async function loadCart() {
  const container = document.getElementById('cart-content');

  try {
    const cart = await apiRequest('/api/cart');

    if (cart.items.length === 0) {
      container.innerHTML = '<p>Tu carrito está vacío.</p>';
      return;
    }

    container.innerHTML = `
      <table class="cart-table">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Precio</th>
            <th>Cantidad</th>
            <th>Subtotal</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          ${cart.items
            .map(
              (item) => `
            <tr>
              <td>${item.image} ${item.name}</td>
              <td>${formatPrice(item.price)}</td>
              <td>${item.quantity}</td>
              <td>${formatPrice(item.price * item.quantity)}</td>
              <td>
                <button class="btn btn-danger remove-item" data-id="${item.productId}">Eliminar</button>
              </td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
      <div class="cart-summary">Total: ${formatPrice(cart.total)}</div>
      <p style="margin-top: 16px">
        <a class="btn btn-primary" href="/checkout.html">Proceder al checkout</a>
      </p>
    `;

    container.querySelectorAll('.remove-item').forEach((button) => {
      button.addEventListener('click', () => removeItem(button.dataset.id));
    });
  } catch (error) {
    if (error.message.includes('sesión')) {
      showAlert('alert-container', 'Debes iniciar sesión para ver el carrito.', 'info');
      setTimeout(() => {
        window.location.href = '/login.html';
      }, 1200);
      container.innerHTML = '';
      return;
    }

    showAlert('alert-container', error.message);
  }
}

async function removeItem(productId) {
  clearAlert('alert-container');

  try {
    await apiRequest(`/api/cart/${productId}`, { method: 'DELETE' });
    showAlert('alert-container', 'Producto eliminado del carrito.', 'success');
    await loadCart();
  } catch (error) {
    showAlert('alert-container', error.message);
  }
}

document.addEventListener('DOMContentLoaded', loadCart);
