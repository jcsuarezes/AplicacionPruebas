document.getElementById('login-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  clearAlert('alert-container');

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  try {
    await apiRequest('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });

    showAlert('alert-container', 'Sesión iniciada correctamente.', 'success');
    setTimeout(() => {
      window.location.href = '/';
    }, 800);
  } catch (error) {
    showAlert('alert-container', error.message);
  }
});
