const mongoose = require('mongoose');
module.exports = mongoose.model('InventoryItem', new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  unit: { type: String, default: 'kg' },
  quantity: { type: Number, required: true, min: 0 },
  reorderLevel: { type: Number, default: 5, min: 0 },
  supplier: { type: String, default: '' },
  lastRestockedAt: { type: Date, default: Date.now },
}, { timestamps: true }));
