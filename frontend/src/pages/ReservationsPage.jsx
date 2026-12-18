import React, { useEffect, useState } from 'react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import Toast from '../components/Toast';
export default function ReservationsPage() {
  const { user } = useAuth();
  const [tables, setTables] = useState([]); const [list, setList] = useState([]);
  const [form, setForm] = useState({ tableId: '', date: new Date().toISOString().slice(0,10), timeSlot: '19:00', partySize: 2, notes: '' });
  const [toast, setToast] = useState('');
  const notify = (m) => { setToast(m); setTimeout(() => setToast(''), 3000); };
  const load = async () => {
    const t = await api.get('/tables'); setTables(t.data); if (t.data[0] && !form.tableId) setForm((f)=>({...f,tableId:t.data[0]._id}));
    if (user) setList((await api.get('/reservations')).data);
  };
  useEffect(() => { load(); }, [user]);
  const book = async (e) => { e.preventDefault(); if (!user) return notify('Login required'); const r = await api.post('/reservations', form); notify(`Reserved: ${r.data.reservationCode}`); load(); };
  return (<div className='container'><div className='card'><h2>Table Reservations</h2><form onSubmit={book} className='grid'><select value={form.tableId} onChange={(e)=>setForm({...form,tableId:e.target.value})}>{tables.map((t)=><option key={t._id} value={t._id}>{t.tableNumber} ({t.status})</option>)}</select><input type='date' value={form.date} onChange={(e)=>setForm({...form,date:e.target.value})}/><input type='time' value={form.timeSlot} onChange={(e)=>setForm({...form,timeSlot:e.target.value})}/><input type='number' min={1} value={form.partySize} onChange={(e)=>setForm({...form,partySize:Number(e.target.value)})}/><button className='btn' type='submit'>Reserve</button></form></div>{user && <div className='card'><table><thead><tr><th>Code</th><th>Table</th><th>Status</th><th>Action</th></tr></thead><tbody>{list.map((r)=><tr key={r._id}><td>{r.reservationCode}</td><td>{r.table?.tableNumber}</td><td>{r.status}</td><td>{r.status==='Confirmed' && <><button className='btn btn-sm' onClick={async()=>{await api.patch(`/reservations/${r._id}/seat`);load();}}>Seat</button> <button className='btn btn-danger btn-sm' onClick={async()=>{await api.patch(`/reservations/${r._id}/cancel`);load();}}>Cancel</button></>}</td></tr>)}</tbody></table></div>}<Toast message={toast}/></div>);
}
