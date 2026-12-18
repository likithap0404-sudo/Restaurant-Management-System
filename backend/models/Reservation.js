const mongoose = require('mongoose');
module.exports = mongoose.model('Reservation', new mongoose.Schema({
  reservationCode: { type: String, required: true, unique: true },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  table: { type: mongoose.Schema.Types.ObjectId, ref: 'Table', required: true },
  date: { type: String, required: true },
  timeSlot: { type: String, required: true },
  partySize: { type: Number, required: true, min: 1 },
  notes: { type: String, default: '' },
  status: { type: String, enum: ['Confirmed', 'Seated', 'Completed', 'Cancelled'], default: 'Confirmed' },
}, { timestamps: true }));
