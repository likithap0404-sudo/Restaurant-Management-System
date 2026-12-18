const QRCode = require('qrcode');
const generateTableQR = async (tableNumber) => {
  const base = process.env.CLIENT_URL || 'http://localhost:5173';
  const qrUrl = `${base}/menu?table=${encodeURIComponent(tableNumber)}`;
  const qrCodeDataUrl = await QRCode.toDataURL(qrUrl, { width: 240, margin: 2 });
  return { qrUrl, qrCodeDataUrl };
};
module.exports = { generateTableQR };
