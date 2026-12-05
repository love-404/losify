const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Use on any route that needs a logged-in user. Sets req.user.
module.exports = async function protect(req, res, next) {
  const token = (req.headers.authorization || '').replace('Bearer ', '');

  try {
    const { id } = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(id);
  } catch {
    req.user = null;
  }

  if (!req.user) return res.status(401).json({ message: 'Please log in first' });
  next();
};
