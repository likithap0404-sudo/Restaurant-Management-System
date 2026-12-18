const mongoose = require('mongoose');
module.exports = mongoose.model('Table', new mongoose.Schema({
  tableNumber: { type: String, required: true, unique: true, trim: true },
  capacity: { type: Number, required: true, min: 1 },
  zone: { type: String, enum: ['Indoor', 'Patio', 'VIP', 'Bar'], default: 'Indoor' },
  status: { type: String, enum: ['Available', 'Reserved', 'Occupied', 'Cleaning'], default: 'Available' },
  qrCodeDataUrl: { type: String, default: '' },
  qrUrl: { type: String, default: '' },
  currentReservation: { type: mongoose.Schema.Types.ObjectId, ref: 'Reservation', default: null },
}, { timestamps: true }));
