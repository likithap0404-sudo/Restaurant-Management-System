const User = require('../models/User');
const Bill = require('../models/Bill');
const Order = require('../models/Order');
const Reservation = require('../models/Reservation');
const InventoryItem = require('../models/InventoryItem');
exports.getUsers = async (req, res, next) => { try { res.json(await User.find().select('-password').sort({ createdAt: -1 })); } catch (e) { next(e); } };
exports.createStaff = async (req, res, next) => { try { const u = await User.create(req.body); res.status(201).json({ id: u._id, name: u.name, email: u.email, role: u.role }); } catch (e) { next(e); } };
exports.toggleUserStatus = async (req, res, next) => { try { const u = await User.findById(req.params.id); u.isActive = !u.isActive; await u.save(); res.json(u); } catch (e) { next(e); } };
exports.getInventory = async (req, res, next) => { try { res.json(await InventoryItem.find().sort({ name: 1 })); } catch (e) { next(e); } };
exports.createInventoryItem = async (req, res, next) => { try { res.status(201).json(await InventoryItem.create(req.body)); } catch (e) { next(e); } };
exports.updateInventoryItem = async (req, res, next) => { try { res.json(await InventoryItem.findByIdAndUpdate(req.params.id, req.body, { new: true })); } catch (e) { next(e); } };
exports.deleteInventoryItem = async (req, res, next) => { try { await InventoryItem.findByIdAndDelete(req.params.id); res.json({ message: 'Deleted' }); } catch (e) { next(e); } };
exports.getSalesReport = async (req, res, next) => {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const paid = await Bill.find({ paymentStatus: 'Paid' }).populate('table', 'tableNumber');
    const overallSales = paid.reduce((s, b) => s + b.totalAmount, 0);
    const dailySales = paid.filter((b) => b.paidAt && b.paidAt.toISOString().slice(0, 10) === today).reduce((s, b) => s + b.totalAmount, 0);
    const byPaymentMethod = await Bill.aggregate([{ $match: { paymentStatus: 'Paid' } }, { $group: { _id: '$paymentMethod', total: { $sum: '$totalAmount' }, count: { $sum: 1 } } }]);
    res.json({ overallSales, dailySales, totalOrders: await Order.countDocuments(), totalReservations: await Reservation.countDocuments(), byPaymentMethod, recentTransactions: paid.slice(0, 20) });
  } catch (e) { next(e); }
};
