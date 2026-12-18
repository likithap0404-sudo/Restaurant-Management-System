const mongoose = require('mongoose');
module.exports = mongoose.model('MenuItem', new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  price: { type: Number, required: true, min: 0 },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  prepTimeMinutes: { type: Number, default: 15 },
  dietaryTag: { type: String, enum: ['Veg', 'Non-Veg', 'Vegan', 'Chef Special'], default: 'Veg' },
  isAvailable: { type: Boolean, default: true },
}, { timestamps: true }));
