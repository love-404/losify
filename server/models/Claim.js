const mongoose = require('mongoose');

const claimSchema = new mongoose.Schema(
  {
    item: { type: mongoose.Schema.Types.ObjectId, ref: 'Item', required: true },
    claimant: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // who sent the request
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // who reported the item
    message: { type: String, trim: true, default: '' },
    status: { type: String, enum: ['pending', 'contact_shared', 'rejected'], default: 'pending' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Claim', claimSchema);
