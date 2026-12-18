import React, { useEffect, useState } from 'react';
import api from '../api/client';
export default function BillingPage() {
  const [tables, setTables] = useState([]); const [bills, setBills] = useState([]);
  const [tableId, setTableId] = useState(''); const [discount, setDiscount] = useState(0);
  const load = async () => { const t = (await api.get('/tables')).data; setTables(t); if (t[0] && !tableId) setTableId(t[0]._id); try { setBills((await api.get('/billing')).data); } catch {} };
  useEffect(() => { load(); }, []);
  const gen = async (e) => { e.preventDefault(); await api.post('/billing/generate', { tableId, discountAmount: Number(discount)||0 }); load(); };
  return (<div className='container'><div className='card'><h2>Billing & Payments</h2><form onSubmit={gen} className='grid'><select value={tableId} onChange={(e)=>setTableId(e.target.value)}>{tables.map((t)=><option key={t._id} value={t._id}>{t.tableNumber}</option>)}</select><input type='number' value={discount} onChange={(e)=>setDiscount(e.target.value)} placeholder='Discount'/><button className='btn' type='submit'>Generate Bill</button></form></div><div className='card'><table><thead><tr><th>Bill</th><th>Table</th><th>Total</th><th>Status</th><th>Pay</th></tr></thead><tbody>{bills.map((b)=><tr key={b._id}><td>{b.billNumber}</td><td>{b.table?.tableNumber}</td><td>₹{b.totalAmount}</td><td>{b.paymentStatus}</td><td>{b.paymentStatus==='Unpaid' ? ['UPI','Card','Cash'].map((m)=><button key={m} className='btn btn-sm' style={{marginRight:4}} onClick={async()=>{await api.post(`/billing/${b._id}/pay`,{paymentMethod:m});load();}}>{m}</button>) : `${b.paymentMethod} (${b.transactionRef})`}</td></tr>)}</tbody></table></div></div>);
}
