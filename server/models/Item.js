const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['lost', 'found'], required: true },
    name: { type: String, required: true, trim: true },
    category: { type: String, enum: ['Electronics', 'Accessories', 'Books', 'Clothes', 'Others'], required: true },
    description: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    date: { type: Date, required: true }, // when it was lost / found
    image: { type: String, default: '' }, // optional, e.g. /uploads/123.jpg
    status: { type: String, enum: ['open', 'recovered'], default: 'open' },
    reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Item', itemSchema);
