const express = require('express');
const fs = require('fs');
const path = require('path');
const Item = require('../models/Item');
const Claim = require('../models/Claim');
const protect = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

// GET /api/items?category=Books&q=bottle&page=1&limit=8   (open items, newest first)
router.get('/', async (req, res) => {
  const { category, q } = req.query;
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 8;

  const filter = { status: 'open' };
  if (category) filter.category = category;
  if (q) {
    const search = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'); // escape special characters
    filter.$or = [{ name: search }, { description: search }, { location: search }];
  }

  const total = await Item.countDocuments(filter);
  const items = await Item.find(filter)
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  res.json({ items, pages: Math.ceil(total / limit) });
});

// GET /api/items/:id
// The reporter's phone and email are only sent after they approve your claim.
router.get('/:id', protect, async (req, res) => {
  const item = await Item.findById(req.params.id).populate('reportedBy', 'name course phone email');
  if (!item) return res.status(404).json({ message: 'Item not found' });

  const owner = item.reportedBy;
  const isOwner = String(owner._id) === String(req.user._id);
  const myClaim = isOwner ? null : await Claim.findOne({ item: item._id, claimant: req.user._id });
  const contactApproved = myClaim && myClaim.status === 'contact_shared';

  res.json({
    item: { ...item.toObject(), reportedBy: { name: owner.name, course: owner.course } },
    isOwner,
    myClaim,
    contact: contactApproved ? { name: owner.name, course: owner.course, phone: owner.phone, email: owner.email } : null,
  });
});

// POST /api/items  (form data, the "image" field is optional)
router.post('/', protect, upload.single('image'), async (req, res) => {
  const { type, name, category, description, location, date, time } = req.body;

  const item = await Item.create({
    type,
    name,
    category,
    description,
    location,
    date: new Date(`${date}T${time || '00:00'}`),
    image: req.file ? `/uploads/${req.file.filename}` : '',
    reportedBy: req.user._id,
  });
  res.status(201).json({ item });
});

// Find an item and make sure the logged-in user is the one who reported it
async function findMyItem(req, res) {
  const item = await Item.findById(req.params.id);
  if (!item) {
    res.status(404).json({ message: 'Item not found' });
    return null;
  }
  if (String(item.reportedBy) !== String(req.user._id)) {
    res.status(403).json({ message: 'Only the person who reported this can do that' });
    return null;
  }
  return item;
}

// PUT /api/items/:id/recover  -> the item has been returned
router.put('/:id/recover', protect, async (req, res) => {
  const item = await findMyItem(req, res);
  if (!item) return;

  item.status = 'recovered';
  await item.save();
  res.json({ item });
});

// DELETE /api/items/:id
router.delete('/:id', protect, async (req, res) => {
  const item = await findMyItem(req, res);
  if (!item) return;

  if (item.image) fs.unlink(path.join(__dirname, '..', item.image), () => {});
  await Claim.deleteMany({ item: item._id });
  await item.deleteOne();
  res.json({ message: 'Deleted' });
});

module.exports = router;
