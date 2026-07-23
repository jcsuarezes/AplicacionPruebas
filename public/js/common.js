async function apiRequest(url, options = {}) {
  const response = await fetch(url, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || 'Error en la solicitud.');
  }

  return data;
}

function formatPrice(value) {
  return `$${Number(value).toFixed(2)}`;
}

function showAlert(containerId, message, type = 'error') {
  const container = document.getElementById(containerId);

  if (!container) {
    return;
  }

  container.innerHTML = `<div class="alert alert-${type}">${message}</div>`;
}

function clearAlert(containerId) {
  const container = document.getElementById(containerId);

  if (container) {
    container.innerHTML = '';
  }
}

async function refreshAuthNav() {
  const userLabel = document.getElementById('user-label');
  const loginLink = document.getElementById('login-link');
  const logoutBtn = document.getElementById('logout-btn');

  if (!userLabel) {
    return;
  }

  try {
    const data = await apiRequest('/api/auth/me');

    if (data.authenticated) {
      userLabel.textContent = `Hola, ${data.user.username}`;
      if (loginLink) loginLink.classList.add('hidden');
      if (logoutBtn) logoutBtn.classList.remove('hidden');
    } else {
      userLabel.textContent = 'Invitado';
      if (loginLink) loginLink.classList.remove('hidden');
      if (logoutBtn) logoutBtn.classList.add('hidden');
    }
  } catch (_error) {
    userLabel.textContent = 'Invitado';
  }
}

async function logout() {
  await apiRequest('/api/auth/logout', { method: 'POST' });
  window.location.href = '/login.html';
}

document.addEventListener('DOMContentLoaded', () => {
  refreshAuthNav();

  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', logout);
  }
});
