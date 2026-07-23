async function loadProducts() {
  const grid = document.getElementById('product-grid');

  try {
    const products = await apiRequest('/api/products');

    grid.innerHTML = products
      .map(
        (product) => `
        <article class="product-card">
          <div class="product-image">${product.image}</div>
          <div class="product-name">${product.name}</div>
          <div class="product-price">${formatPrice(product.price)}</div>
          <p>${product.description}</p>
          <button class="btn btn-primary add-to-cart" data-id="${product.id}">Añadir al carrito</button>
        </article>
      `
      )
      .join('');

    grid.querySelectorAll('.add-to-cart').forEach((button) => {
      button.addEventListener('click', () => addToCart(button.dataset.id));
    });
  } catch (error) {
    showAlert('alert-container', error.message);
  }
}

async function addToCart(productId) {
  clearAlert('alert-container');

  try {
    await apiRequest('/api/cart/add', {
      method: 'POST',
      body: JSON.stringify({ productId: Number(productId), quantity: 1 }),
    });

    showAlert('alert-container', 'Producto agregado al carrito.', 'success');
  } catch (error) {
    if (error.message.includes('sesión')) {
      showAlert('alert-container', 'Debes iniciar sesión para agregar productos. Redirigiendo...', 'info');
      setTimeout(() => {
        window.location.href = '/login.html';
      }, 1200);
      return;
    }

    showAlert('alert-container', error.message);
  }
}

document.addEventListener('DOMContentLoaded', loadProducts);
