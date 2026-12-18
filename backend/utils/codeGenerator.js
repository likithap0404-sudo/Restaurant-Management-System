const crypto = require('crypto');
const generateCode = (prefix) => `${prefix}-${Date.now().toString().slice(-4)}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
module.exports = { generateCode };
