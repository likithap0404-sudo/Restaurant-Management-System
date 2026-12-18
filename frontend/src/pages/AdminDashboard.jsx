import React, { useEffect, useState } from 'react';
import api from '../api/client';
export default function AdminDashboard() {
  const [sales, setSales] = useState(null); const [tables, setTables] = useState([]); const [inv, setInv] = useState([]);
  const [tNum, setTNum] = useState(''); const [cap, setCap] = useState(4);
  const load = async () => { setSales((await api.get('/admin/sales')).data); setTables((await api.get('/tables')).data); setInv((await api.get('/admin/inventory')).data); };
  useEffect(() => { load(); }, []);
  return (<div className='container'><h2>Admin Dashboard</h2>{sales && <div className='kpi-grid'><div className='kpi'>Daily: ₹{sales.dailySales}</div><div className='kpi'>Overall: ₹{sales.overallSales}</div><div className='kpi'>Orders: {sales.totalOrders}</div><div className='kpi'>Reservations: {sales.totalReservations}</div></div>}<div className='card'><h3>Add Table & QR</h3><form onSubmit={async(e)=>{e.preventDefault();await api.post('/tables',{tableNumber:tNum,capacity:Number(cap),zone:'Indoor'});setTNum('');load();}} className='grid'><input placeholder='Table # (T-05)' value={tNum} onChange={(e)=>setTNum(e.target.value)} required/><input type='number' value={cap} onChange={(e)=>setCap(e.target.value)}/><button className='btn' type='submit'>Create</button></form><div className='grid'>{tables.map((t)=><div className='card' key={t._id}><strong>{t.tableNumber}</strong>{t.qrCodeDataUrl && <img src={t.qrCodeDataUrl} alt={t.tableNumber} style={{width:120,display:'block',marginTop:6}}/>}</div>)}</div></div><div className='card'><h3>Inventory</h3><ul>{inv.map((i)=><li key={i._id}>{i.name}: {i.quantity} {i.unit}</li>)}</ul></div></div>);
}
