const { findUserByCredentials } = require('../../data/users');

function authenticate(username, password) {
  if (!username || !password) {
    return { success: false, error: 'Usuario y contraseña son obligatorios.' };
  }

  const user = findUserByCredentials(username.trim(), password);

  if (!user) {
    return { success: false, error: 'Credenciales inválidas.' };
  }

  return {
    success: true,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
    },
  };
}

function logout(session) {
  if (session) {
    session.user = null;
  }

  return { success: true };
}

function getCurrentUser(session) {
  if (!session || !session.user) {
    return null;
  }

  return session.user;
}

module.exports = {
  authenticate,
  logout,
  getCurrentUser,
};
