import React, { useEffect, useState } from 'react';
import api from '../api/client';
import { useSocket } from '../context/SocketContext';
export default function KitchenDashboard() {
  const socket = useSocket();
  const [orders, setOrders] = useState([]);
  const load = async () => setOrders((await api.get('/orders')).data.filter((o)=>o.status!=='Cancelled'));
  useEffect(() => { load(); }, []);
  useEffect(() => { if (!socket) return; socket.on('kot:generated', load); socket.on('kot:updated', load); return () => { socket.off('kot:generated', load); socket.off('kot:updated', load); }; }, [socket]);
  return (<div className='container'><h2>Kitchen KOT Board</h2><div className='grid'>{orders.map((o)=><div className='card' key={o._id}><strong>{o.kotNumber}</strong> <span className='badge'>{o.status}</span><p>Table {o.table?.tableNumber}</p><ul>{o.items.map((i,idx)=><li key={idx}>{i.quantity}x {i.name} {i.specialInstructions && <em>({i.specialInstructions})</em>}</li>)}</ul><div style={{display:'flex',gap:4,flexWrap:'wrap'}}>{['Pending','Preparing','Ready','Served'].map((s)=><button key={s} className='btn btn-sm' onClick={async()=>{await api.patch(`/orders/${o._id}/status`,{status:s});load();}}>{s}</button>)}</div></div>)}</div></div>);
}
