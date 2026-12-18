const Category = require('../models/Category');
const MenuItem = require('../models/MenuItem');
exports.getCategories = async (req, res, next) => { try { res.json(await Category.find().sort({ name: 1 })); } catch (e) { next(e); } };
exports.createCategory = async (req, res, next) => { try { res.status(201).json(await Category.create(req.body)); } catch (e) { next(e); } };
exports.deleteCategory = async (req, res, next) => { try { await Category.findByIdAndDelete(req.params.id); res.json({ message: 'Deleted' }); } catch (e) { next(e); } };
exports.getMenuItems = async (req, res, next) => {
  try {
    const { search, category, availableOnly } = req.query;
    const q = {};
    if (category && category !== 'all') q.category = category;
    if (availableOnly === 'true') q.isAvailable = true;
    if (search && search.trim()) q.$or = [{ name: new RegExp(search.trim(), 'i') }, { description: new RegExp(search.trim(), 'i') }];
    res.json(await MenuItem.find(q).populate('category', 'name').sort({ createdAt: -1 }));
  } catch (e) { next(e); }
};
exports.createMenuItem = async (req, res, next) => { try { res.status(201).json(await (await MenuItem.create(req.body)).populate('category', 'name')); } catch (e) { next(e); } };
exports.updateMenuItem = async (req, res, next) => { try { res.json(await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('category', 'name')); } catch (e) { next(e); } };
exports.deleteMenuItem = async (req, res, next) => { try { await MenuItem.findByIdAndDelete(req.params.id); res.json({ message: 'Deleted' }); } catch (e) { next(e); } };
