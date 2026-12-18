const mongoose = require('mongoose');
module.exports = mongoose.model('Bill', new mongoose.Schema({
  billNumber: { type: String, required: true, unique: true },
  table: { type: mongoose.Schema.Types.ObjectId, ref: 'Table', required: true },
  orders: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Order' }],
  subtotal: { type: Number, required: true },
  taxRate: { type: Number, default: 0.05 },
  taxAmount: { type: Number, required: true },
  serviceChargeRate: { type: Number, default: 0.1 },
  serviceChargeAmount: { type: Number, required: true },
  discountAmount: { type: Number, default: 0 },
  totalAmount: { type: Number, required: true },
  paymentMethod: { type: String, enum: ['Cash', 'Card', 'UPI', 'Pending'], default: 'Pending' },
  paymentStatus: { type: String, enum: ['Unpaid', 'Paid', 'Refunded'], default: 'Unpaid' },
  transactionRef: { type: String, default: '' },
  paidAt: { type: Date, default: null },
}, { timestamps: true }));
