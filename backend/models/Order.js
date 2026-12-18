const mongoose = require('mongoose');
const orderItemSchema = new mongoose.Schema({
  menuItem: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem', required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  quantity: { type: Number, required: true, min: 1 },
  specialInstructions: { type: String, default: '' },
}, { _id: false });
module.exports = mongoose.model('Order', new mongoose.Schema({
  orderNumber: { type: String, required: true, unique: true },
  kotNumber: { type: String, required: true, unique: true },
  table: { type: mongoose.Schema.Types.ObjectId, ref: 'Table', required: true },
  placedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  source: { type: String, enum: ['QR', 'Waiter', 'Customer'], default: 'QR' },
  items: { type: [orderItemSchema], required: true },
  status: { type: String, enum: ['Pending', 'Preparing', 'Ready', 'Served', 'Cancelled'], default: 'Pending' },
  bill: { type: mongoose.Schema.Types.ObjectId, ref: 'Bill', default: null },
}, { timestamps: true }));
