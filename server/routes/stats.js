const express = require('express');
const Item = require('../models/Item');
const User = require('../models/User');

const router = express.Router();

// numbers shown on the home page
router.get('/', async (req, res) => {
  res.json({
    reported: await Item.countDocuments(),
    recovered: await Item.countDocuments({ status: 'recovered' }),
    users: await User.countDocuments(),
  });
});

module.exports = router;
