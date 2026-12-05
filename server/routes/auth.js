const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const protect = require('../middleware/auth');

const router = express.Router();

const makeToken = (user) => jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' });
const userData = (u) => ({ _id: u._id, name: u.name, email: u.email, phone: u.phone, course: u.course });

router.post('/register', async (req, res) => {
  const { name, email, phone, course, password } = req.body;

  if (!name || !email || !phone || !password) {
    return res.status(400).json({ message: 'Please fill in all required fields' });
  }
  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters' });
  }
  if (await User.findOne({ email: email.toLowerCase() })) {
    return res.status(400).json({ message: 'This email is already registered' });
  }

  const user = await User.create({ name, email, phone, course, password });
  res.status(201).json({ token: makeToken(user), user: userData(user) });
});

router.post('/login', async (req, res) => {
  const { email = '', password = '' } = req.body;

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: 'Wrong email or password' });
  }
  res.json({ token: makeToken(user), user: userData(user) });
});

// who is logged in right now?
router.get('/me', protect, (req, res) => {
  res.json({ user: userData(req.user) });
});

module.exports = router;
