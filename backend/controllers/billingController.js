const Bill = require('../models/Bill');
const Order = require('../models/Order');
const Table = require('../models/Table');
const { generateCode } = require('../utils/codeGenerator');
exports.generateBill = async (req, res, next) => {
  try {
    const { tableId, discountAmount = 0 } = req.body;
    const orders = await Order.find({ table: tableId, status: { $ne: 'Cancelled' }, bill: null });
    if (!orders.length) return res.status(400).json({ message: 'No unbilled orders for table' });
    const subtotal = orders.reduce((s, o) => s + o.items.reduce((x, i) => x + i.price * i.quantity, 0), 0);
    const taxRate = Number(process.env.DEFAULT_TAX_RATE || 0.05);
    const serviceChargeRate = Number(process.env.DEFAULT_SERVICE_CHARGE_RATE || 0.1);
    const taxAmount = Number((subtotal * taxRate).toFixed(2));
    const serviceChargeAmount = Number((subtotal * serviceChargeRate).toFixed(2));
    const discount = Math.max(0, Number(discountAmount) || 0);
    const totalAmount = Math.max(0, Number((subtotal + taxAmount + serviceChargeAmount - discount).toFixed(2)));
    const bill = await Bill.create({ billNumber: generateCode('BILL'), table: tableId, orders: orders.map((o) => o._id), subtotal, taxRate, taxAmount, serviceChargeRate, serviceChargeAmount, discountAmount: discount, totalAmount });
    await Order.updateMany({ _id: { $in: orders.map((o) => o._id) } }, { bill: bill._id });
    res.status(201).json(await Bill.findById(bill._id).populate('table', 'tableNumber zone'));
  } catch (e) { next(e); }
};
exports.getBills = async (req, res, next) => {
  try { res.json(await Bill.find().populate('table', 'tableNumber zone').sort({ createdAt: -1 })); } catch (e) { next(e); }
};
exports.payBill = async (req, res, next) => {
  try {
    const { paymentMethod, transactionRef } = req.body;
    const bill = await Bill.findById(req.params.id);
    bill.paymentMethod = paymentMethod; bill.paymentStatus = 'Paid';
    bill.transactionRef = transactionRef || generateCode('TXN'); bill.paidAt = new Date();
    await bill.save();
    const table = await Table.findByIdAndUpdate(bill.table, { status: 'Available', currentReservation: null }, { new: true });
    const io = req.app.get('io');
    if (io) { io.emit('bill:paid', bill); io.emit('table:updated', table); }
    res.json(bill);
  } catch (e) { next(e); }
};
