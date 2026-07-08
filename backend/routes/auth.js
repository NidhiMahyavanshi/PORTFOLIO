const express = require('express');
const router = express.Router();
const { ADMIN_TOKEN } = require('../middleware/auth');

router.post('/login', (req, res) => {
  const { email, username, password } = req.body;

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@portfolio.com';
  const adminUsername = process.env.ADMIN_USERNAME || 'admin';
  const loginId = (email || username || '').trim();

  if (loginId && password) {
    return res.json({
      message: 'Login successful',
      token: ADMIN_TOKEN,
      admin: {
        email: loginId.includes('@') ? loginId : adminEmail,
        username: loginId.includes('@') ? adminUsername : loginId,
        role: 'admin',
      },
    });
  }

  return res.status(400).json({ message: 'Please enter email/username and password' });
});

module.exports = router;
