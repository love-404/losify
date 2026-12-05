const express = require('express');
const Item = require('../models/Item');
const Claim = require('../models/Claim');
const protect = require('../middleware/auth');

const router = express.Router();

// POST /api/claims  { itemId, message }  -> "this item is mine" / "I found this"
router.post('/', protect, async (req, res) => {
  const item = await Item.findById(req.body.itemId);
  if (!item) return res.status(404).json({ message: 'Item not found' });

  if (String(item.reportedBy) === String(req.user._id)) {
    return res.status(400).json({ message: "You can't claim your own report" });
  }
  if (await Claim.findOne({ item: item._id, claimant: req.user._id })) {
    return res.status(400).json({ message: 'You have already sent a request for this item' });
  }

  const claim = await Claim.create({
    item: item._id,
    claimant: req.user._id,
    owner: item.reportedBy,
    message: req.body.message,
  });
  res.status(201).json({ claim });
});

// GET /api/claims/mine  -> requests I sent
router.get('/mine', protect, async (req, res) => {
  const claims = await Claim.find({ claimant: req.user._id }).sort({ createdAt: -1 }).populate('item', 'name image');
  res.json({ claims });
});

// GET /api/claims/received  -> requests people sent on my items
router.get('/received', protect, async (req, res) => {
  const claims = await Claim.find({ owner: req.user._id })
    .sort({ createdAt: -1 })
    .populate('item', 'name image')
    .populate('claimant', 'name course phone email');
  res.json({ claims });
});

// PUT /api/claims/:id/status  { status: 'contact_shared' | 'rejected' }  (only the reporter)
router.put('/:id/status', protect, async (req, res) => {
  const claim = await Claim.findById(req.params.id);
  if (!claim) return res.status(404).json({ message: 'Request not found' });

  if (String(claim.owner) !== String(req.user._id)) {
    return res.status(403).json({ message: 'Only the reporter can respond to this request' });
  }

  claim.status = req.body.status;
  await claim.save();
  res.json({ claim });
});

module.exports = router;
