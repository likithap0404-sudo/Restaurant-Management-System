const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');
const Table = require('../models/Table');
const { generateCode } = require('../utils/codeGenerator');
exports.createOrder = async (req, res, next) => {
  try {
    const { tableId, items, source = 'QR' } = req.body;
    const table = await Table.findById(tableId);
    if (!table) return res.status(404).json({ message: 'Table not found' });
    const dbItems = await MenuItem.find({ _id: { $in: items.map((i) => i.menuItemId) }, isAvailable: true });
    const map = new Map(dbItems.map((m) => [m._id.toString(), m]));
    const orderItems = items.map((i) => {
      const m = map.get(i.menuItemId);
      if (!m) throw Object.assign(new Error('Menu item unavailable'), { statusCode: 400 });
      return { menuItem: m._id, name: m.name, price: m.price, quantity: Number(i.quantity) || 1, specialInstructions: i.specialInstructions || '' };
    });
    const order = await Order.create({ orderNumber: generateCode('ORD'), kotNumber: generateCode('KOT'), table: table._id, placedBy: req.user?._id || null, source, items: orderItems });
    if (table.status !== 'Occupied') { table.status = 'Occupied'; await table.save(); }
    const pop = await Order.findById(order._id).populate('table', 'tableNumber zone status');
    const io = req.app.get('io');
    if (io) { io.emit('order:created', pop); io.emit('kot:generated', pop); io.emit('table:updated', table); }
    res.status(201).json(pop);
  } catch (e) { next(e); }
};
exports.getOrders = async (req, res, next) => {
  try { res.json(await Order.find().populate('table', 'tableNumber zone status').sort({ createdAt: -1 })); } catch (e) { next(e); }
};
exports.updateOrderStatus = async (req, res, next) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true }).populate('table', 'tableNumber zone status');
    const io = req.app.get('io');
    if (io) { io.emit('order:status-updated', order); io.emit('kot:updated', order); }
    res.json(order);
  } catch (e) { next(e); }
};
exports.getOrderAnalytics = async (req, res, next) => {
  try {
    const byStatus = await Order.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
    res.json({ byStatus });
  } catch (e) { next(e); }
};
