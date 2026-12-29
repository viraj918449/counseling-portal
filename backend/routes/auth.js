const express = require('express');
const router = express.Router();

router.post('/login', (req, res) => {
  const { username, password } = req.body;

  const validUser = process.env.ADMIN_USER || 'admin';
  const validPass = process.env.ADMIN_PASSWORD || 'admin123';

  if (username === validUser && password === validPass) {
    // Simple session token
    return res.json({ success: true, token: 'counseling-admin-session-ok' });
  }

  return res.status(401).json({ success: false, message: 'Invalid username or password' });
});

module.exports = router;