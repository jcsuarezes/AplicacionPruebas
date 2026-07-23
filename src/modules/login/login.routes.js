const express = require('express');
const loginService = require('./login.service');

const router = express.Router();

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  const result = loginService.authenticate(username, password);

  if (!result.success) {
    return res.status(401).json(result);
  }

  req.session.user = result.user;
  return res.json({ success: true, user: result.user });
});

router.post('/logout', (req, res) => {
  loginService.logout(req.session);
  req.session.destroy(() => {
    res.json({ success: true });
  });
});

router.get('/me', (req, res) => {
  const user = loginService.getCurrentUser(req.session);

  if (!user) {
    return res.status(401).json({ authenticated: false });
  }

  return res.json({ authenticated: true, user });
});

module.exports = router;
