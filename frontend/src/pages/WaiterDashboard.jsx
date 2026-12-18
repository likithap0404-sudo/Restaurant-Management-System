import React, { useEffect, useState } from 'react';
import api from '../api/client';
import { useSocket } from '../context/SocketContext';
export default function WaiterDashboard() {
  const socket = useSocket();
  const [tables, setTables] = useState([]); const [orders, setOrders] = useState([]);
  const load = async () => { setTables((await api.get('/tables')).data); setOrders((await api.get('/orders')).data); };
  useEffect(() => { load(); }, []);
  useEffect(() => { if (!socket) return; socket.on('order:created', load); socket.on('order:status-updated', load); socket.on('table:updated', load); return () => { socket.off('order:created', load); socket.off('order:status-updated', load); socket.off('table:updated', load); }; }, [socket]);
  return (<div className='container'><div className='card'><h2>Waiter Floor</h2><div className='grid'>{tables.map((t)=><div className='card' key={t._id}><strong>{t.tableNumber}</strong> <span className='badge'>{t.status}</span><div style={{marginTop:8,display:'flex',gap:4}}>{['Available','Occupied','Cleaning'].map((s)=><button key={s} className='btn btn-sm' onClick={async()=>{await api.patch(`/tables/${t._id}/status`,{status:s});load();}}>{s}</button>)}</div></div>)}</div></div><div className='card'><h3>Live Orders</h3><table><thead><tr><th>Order/KOT</th><th>Table</th><th>Status</th><th>Action</th></tr></thead><tbody>{orders.map((o)=><tr key={o._id}><td>{o.orderNumber} / {o.kotNumber}</td><td>{o.table?.tableNumber}</td><td><span className='badge'>{o.status}</span></td><td>{o.status==='Ready' && <button className='btn btn-sm' onClick={async()=>{await api.patch(`/orders/${o._id}/status`,{status:'Served'});load();}}>Served</button>}</td></tr>)}</tbody></table></div></div>);
}
