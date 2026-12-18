import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/client';
import Toast from '../components/Toast';
import TableQrManager from '../components/TableQrManager';

export default function MenuPage() {
  const [params] = useSearchParams();
  const [tables, setTables] = useState([]);
  const [tableId, setTableId] = useState('');
  const [cats, setCats] = useState([]);
  const [catId, setCatId] = useState('all');
  const [search, setSearch] = useState('');
  const [items, setItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState('');
  const [showQrPanel, setShowQrPanel] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const notify = (m) => {
    setToast(m);
    setTimeout(() => setToast(''), 3000);
  };

  useEffect(() => {
    api
      .get('/menu/categories')
      .then((r) => setCats(r.data))
      .catch(() => notify('Failed to load categories'));

    api
      .get('/tables')
      .then((r) => {
        const list = r.data || [];
        setTables(list);
        const qrCode = params.get('table');
        const match =
          list.find((t) => t.tableNumber === qrCode || t.code === qrCode) || list[0];
        if (match) setTableId(match._id);
      })
      .catch(() => notify('Failed to load tables'));
  }, [params]);

  useEffect(() => {
    api
      .get('/menu/items', { params: { search, category: catId, availableOnly: true } })
      .then((r) => setItems(r.data))
      .catch(() => notify('Failed to load menu items'));
  }, [search, catId]);

  const add = (it) =>
    setCart((p) => {
      const i = p.findIndex((x) => x.menuItemId === it._id);
      if (i > -1) {
        const c = [...p];
        c[i] = { ...c[i], quantity: c[i].quantity + 1 };
        return c;
      }
      return [
        ...p,
        {
          menuItemId: it._id,
          name: it.name,
          price: it.price,
          quantity: 1,
          specialInstructions: '',
        },
      ];
    });

  const submitOrder = async () => {
    try {
      if (!tableId) return notify('Please select a table first');
      if (!cart.length) return notify('Cart is empty');
      setSubmitting(true);
      const r = await api.post('/orders', { tableId, source: 'QR', items: cart });
      setCart([]);
      notify(`Order ${r.data.orderNumber} • KOT ${r.data.kotNumber}`);
    } catch (err) {
      notify(err.response?.data?.message || err.message || 'Order failed');
    } finally {
      setSubmitting(false);
    }
  };

  const normalizedTables = tables.map((t) => ({
    ...t,
    code: t.code || t.tableNumber,
  }));

  return (
    <div className="container">
      <div className="card">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
            marginBottom: 12,
          }}
        >
          <h2 style={{ margin: 0 }}>QR Digital Menu</h2>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setShowQrPanel((prev) => !prev)}
          >
            {showQrPanel ? 'Hide QR Scanner / Generator' : 'Scan / Generate Table QR'}
          </button>
        </div>

        <div className="grid">
          <select value={tableId} onChange={(e) => setTableId(e.target.value)}>
            {tables.map((t) => (
              <option key={t._id} value={t._id}>
                {t.tableNumber || t.code} ({t.status})
              </option>
            ))}
          </select>

          <input
            placeholder="Search dishes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select value={catId} onChange={(e) => setCatId(e.target.value)}>
            <option value="all">All Categories</option>
            {cats.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {showQrPanel && <TableQrManager tables={normalizedTables} />}

      <div className="grid">
        {items.map((it) => (
          <div className="card" key={it._id}>
            <strong>{it.name}</strong> <span className="badge">{it.dietaryTag}</span>
            <p>₹{it.price}</p>
            <button className="btn btn-sm" type="button" onClick={() => add(it)}>
              Add
            </button>
          </div>
        ))}
      </div>

      {cart.length > 0 && (
        <div className="card">
          <h3>Order Cart</h3>
          {cart.map((c, idx) => (
            <div
              key={c.menuItemId}
              style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'center' }}
            >
              <span>
                {c.name} x{c.quantity}
              </span>
              <input
                placeholder="Special instructions"
                value={c.specialInstructions}
                onChange={(e) => {
                  const v = e.target.value;
                  setCart((p) =>
                    p.map((x, i) => (i === idx ? { ...x, specialInstructions: v } : x))
                  );
                }}
              />
            </div>
          ))}
          <button
            className="btn"
            type="button"
            disabled={submitting}
            onClick={submitOrder}
          >
            {submitting ? 'Placing Order...' : 'Place Order & Generate KOT'}
          </button>
        </div>
      )}

      <Toast message={toast} />
    </div>
  );
}
