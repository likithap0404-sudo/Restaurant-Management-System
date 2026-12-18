require('dotenv').config();
const connectDB = require('../config/db');
const User = require('../models/User');
const Category = require('../models/Category');
const MenuItem = require('../models/MenuItem');
const Table = require('../models/Table');
const InventoryItem = require('../models/InventoryItem');
const { generateTableQR } = require('./qrGenerator');
(async () => {
  await connectDB();
  for (const [email, name, password, role] of [
    ['admin@rms.local', 'Admin User', 'Admin@123', 'admin'],
    ['waiter@rms.local', 'Waiter Sam', 'Waiter@123', 'waiter'],
    ['kitchen@rms.local', 'Chef Maya', 'Kitchen@123', 'kitchen'],
    ['customer@rms.local', 'Customer Alex', 'Customer@123', 'customer'],
  ]) {
    let u = await User.findOne({ email });
    if (!u) u = new User({ email, name, password, role });
    else { u.name = name; u.password = password; u.role = role; }
    await u.save();
  }
  const cats = {};
  for (const name of ['Starters', 'Mains', 'Beverages', 'Desserts']) {
    cats[name] = (await Category.findOneAndUpdate({ name }, { name }, { upsert: true, new: true }))._id;
  }
  for (const [name, price, cat, dietaryTag] of [
    ['Crispy Paneer Tikka', 240, 'Starters', 'Veg'],
    ['Smoked Butter Chicken', 520, 'Mains', 'Chef Special'],
    ['Masala Cold Brew', 160, 'Beverages', 'Veg'],
    ['Saffron Rasmalai Cake', 210, 'Desserts', 'Veg'],
    ['Grilled Fish Tacos', 300, 'Mains', 'Non-Veg'],
    ['Classic Margherita Pizza', 350, 'Mains', 'Veg'],
    ['Spicy Chicken Wings', 280, 'Starters', 'Non-Veg'],
    ['Mango Lassi', 120, 'Beverages', 'Veg'],
    ['Chocolate Lava Cake', 190, 'Desserts', 'Veg'],
    ['Paneer Butter Masala', 400, 'Mains', 'Veg'],
    ['Lemon Herb Grilled Chicken', 450, 'Mains', 'Non-Veg'],
    ['Cappuccino', 150, 'Beverages', 'Veg'],
    ['Gulab Jamun Cheesecake', 220, 'Desserts', 'Veg'],
    
  ]) {
    await MenuItem.findOneAndUpdate({ name }, { name, price, category: cats[cat], dietaryTag }, { upsert: true, new: true });
  }
  for (const [tableNumber, capacity, zone] of [['T-01', 2, 'Indoor'], ['T-02', 4, 'Indoor'], ['T-03', 4, 'Patio'], ['T-04', 6, 'VIP']]) {
    const qr = await generateTableQR(tableNumber);
    await Table.findOneAndUpdate({ tableNumber }, { tableNumber, capacity, zone, ...qr }, { upsert: true, new: true });
  }
  for (const [name, unit, quantity, reorderLevel] of [['Paneer', 'kg', 14, 5], ['Basmati Rice', 'kg', 30, 10], ['Olive Oil', 'L', 4, 6]]) {
    await InventoryItem.findOneAndUpdate({ name }, { name, unit, quantity, reorderLevel }, { upsert: true, new: true });
  }
  console.log('Seeded'); process.exit(0);
})();
