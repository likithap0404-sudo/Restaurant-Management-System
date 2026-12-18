const Reservation = require('../models/Reservation');
const Table = require('../models/Table');
const { generateCode } = require('../utils/codeGenerator');
exports.createReservation = async (req, res, next) => {
  try {
    const { tableId, date, timeSlot, partySize, notes } = req.body;
    const table = await Table.findById(tableId);
    if (!table) return res.status(404).json({ message: 'Table not found' });
    const conflict = await Reservation.findOne({ table: tableId, date, timeSlot, status: { $in: ['Confirmed', 'Seated'] } });
    if (conflict) return res.status(409).json({ message: 'Slot already reserved' });
    const r = await Reservation.create({ reservationCode: generateCode('RES'), customer: req.user._id, table: tableId, date, timeSlot, partySize, notes });
    if (table.status === 'Available') { table.status = 'Reserved'; table.currentReservation = r._id; await table.save(); }
    const pop = await r.populate(['table', 'customer']);
    req.app.get('io')?.emit('reservation:updated', pop);
    res.status(201).json(pop);
  } catch (e) { next(e); }
};
exports.getReservations = async (req, res, next) => {
  try {
    const filter = req.user.role === 'customer' ? { customer: req.user._id } : {};
    res.json(await Reservation.find(filter).populate('table', 'tableNumber capacity zone status').populate('customer', 'name email').sort({ createdAt: -1 }));
  } catch (e) { next(e); }
};
exports.cancelReservation = async (req, res, next) => {
  try {
    const r = await Reservation.findById(req.params.id);
    r.status = 'Cancelled'; await r.save();
    await Table.findByIdAndUpdate(r.table, { status: 'Available', currentReservation: null });
    res.json(r);
  } catch (e) { next(e); }
};
exports.seatReservation = async (req, res, next) => {
  try {
    const r = await Reservation.findById(req.params.id);
    r.status = 'Seated'; await r.save();
    await Table.findByIdAndUpdate(r.table, { status: 'Occupied', currentReservation: r._id });
    res.json(r);
  } catch (e) { next(e); }
};
