const Table = require('../models/Table');
const { generateTableQR } = require('../utils/qrGenerator');
exports.getTables = async (req, res, next) => { try { res.json(await Table.find().populate('currentReservation').sort({ tableNumber: 1 })); } catch (e) { next(e); } };
exports.getTableByNumber = async (req, res, next) => { try { res.json(await Table.findOne({ tableNumber: req.params.tableNumber })); } catch (e) { next(e); } };
exports.createTable = async (req, res, next) => {
  try {
    const { tableNumber, capacity, zone } = req.body;
    const qr = await generateTableQR(tableNumber);
    const t = await Table.create({ tableNumber, capacity, zone: zone || 'Indoor', ...qr });
    req.app.get('io')?.emit('table:updated', t);
    res.status(201).json(t);
  } catch (e) { next(e); }
};
exports.regenerateQR = async (req, res, next) => {
  try {
    const t = await Table.findById(req.params.id);
    Object.assign(t, await generateTableQR(t.tableNumber));
    await t.save();
    res.json(t);
  } catch (e) { next(e); }
};
exports.updateTableStatus = async (req, res, next) => {
  try {
    const t = await Table.findByIdAndUpdate(req.params.id, { status: req.body.status, ...(req.body.status === 'Available' ? { currentReservation: null } : {}) }, { new: true });
    req.app.get('io')?.emit('table:updated', t);
    res.json(t);
  } catch (e) { next(e); }
};
exports.deleteTable = async (req, res, next) => { try { await Table.findByIdAndDelete(req.params.id); res.json({ message: 'Deleted' }); } catch (e) { next(e); } };
