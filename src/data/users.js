const users = [
  { id: 1, username: 'demo', password: 'demo123', email: 'demo@prestashop.com' },
  { id: 2, username: 'admin', password: 'admin123', email: 'admin@prestashop.com' },
];

function findUserByCredentials(username, password) {
  return (
    users.find(
      (user) => user.username === username && user.password === password
    ) || null
  );
}

function findUserById(id) {
  return users.find((user) => user.id === Number(id)) || null;
}

module.exports = {
  findUserByCredentials,
  findUserById,
};
