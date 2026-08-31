import { useCallback, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { CalendarCheck, CalendarDays, CircleCheckBig, Clock3, CircleX, IndianRupee, Wrench, UserPlus, ArrowUpRight } from 'lucide-react';
import { AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { getDashboard } from '../services/api';
import { money, compact, shortDate } from '../utils/format';
import StatusBadge from '../components/StatusBadge';
import { Loading, ErrorState } from '../components/StateViews';

const socketUrl=import.meta.env.VITE_SOCKET_URL||'http://localhost:5000';
const icons=[CalendarCheck,CalendarDays,CircleCheckBig,Clock3,CircleX,IndianRupee,Wrench,UserPlus];
export default function Dashboard(){
 const [data,setData]=useState(null),[loading,setLoading]=useState(true),[error,setError]=useState(''),[live,setLive]=useState(false);
 const load=useCallback(async()=>{try{setError('');const d=await getDashboard();setData(d)}catch(e){setError(e.response?.data?.message||e.message)}finally{setLoading(false)}},[]);
 useEffect(()=>{load();const socket=io(socketUrl,{transports:['websocket','polling']});socket.on('connect',()=>setLive(true));socket.on('disconnect',()=>setLive(false));socket.on('booking:updated',()=>load());return()=>socket.close()},[load]);
 if(loading)return <Loading label="Loading operations dashboard..."/>; if(error)return <ErrorState message={error} onRetry={load}/>;
 const m=data.metrics; const cards=[['Total bookings',m.totalBookings],['Today’s bookings',m.todayBookings],['Completed',m.completedBookings],['Pending / active',m.pendingBookings],['Cancelled',m.cancelledBookings],['Total revenue',money(m.totalRevenue)],['Active mechanics',m.activeMechanics],['New customers',m.newCustomers]];
 return <div>
  <div className="page-head"><div><h1>Operations overview</h1><p>Monitor service activity, mechanics and revenue in real time.</p></div><div className={`live-pill ${live?'online':'offline'}`}><span/> {live?'Live':'Reconnecting'}</div></div>
  <section className="metrics-grid">{cards.map((c,i)=>{const Icon=icons[i];return <article className="metric-card" key={c[0]}><div className="metric-top"><span>{c[0]}</span><div className="metric-icon"><Icon size={19}/></div></div><strong>{typeof c[1]==='number'?compact(c[1]):c[1]}</strong><div className="metric-note"><ArrowUpRight size={14}/> Live from database</div></article>})}</section>
  <section className="chart-grid">
   <article className="panel"><div className="panel-head"><div><h3>Bookings over time</h3><p>Last 7 days</p></div></div><div className="chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={data.bookingTrend}><defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="currentColor" stopOpacity={.28}/><stop offset="95%" stopColor="currentColor" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="date" tickFormatter={v=>v.slice(5)}/><YAxis allowDecimals={false}/><Tooltip/><Area type="monotone" dataKey="bookings" stroke="currentColor" fill="url(#g1)" strokeWidth={2.4}/></AreaChart></ResponsiveContainer></div></article>
   <article className="panel"><div className="panel-head"><div><h3>Revenue over time</h3><p>Completed bookings</p></div></div><div className="chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={data.bookingTrend}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="date" tickFormatter={v=>v.slice(5)}/><YAxis tickFormatter={compact}/><Tooltip formatter={money}/><Bar dataKey="revenue" fill="currentColor" radius={[7,7,0,0]}/></BarChart></ResponsiveContainer></div></article>
   <article className="panel"><div className="panel-head"><div><h3>Booking status</h3><p>Current distribution</p></div></div><div className="chart"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={data.statusBreakdown} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={86} innerRadius={52} paddingAngle={3}>{data.statusBreakdown.map((_,i)=><Cell key={i} fill={`hsl(${205+i*37} 70% ${45+i*3}%)`}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer></div><div className="legend-list">{data.statusBreakdown.map(x=><span key={x.name}><i/> {x.name} <b>{x.value}</b></span>)}</div></article>
   <article className="panel"><div className="panel-head"><div><h3>Service breakdown</h3><p>Bookings by category</p></div></div><div className="chart"><ResponsiveContainer width="100%" height="100%"><BarChart layout="vertical" data={data.serviceBreakdown.slice(0,6)}><CartesianGrid strokeDasharray="3 3" horizontal={false}/><XAxis type="number"/><YAxis width={80} dataKey="name" type="category"/><Tooltip/><Bar dataKey="value" fill="currentColor" radius={[0,7,7,0]}/></BarChart></ResponsiveContainer></div></article>
  </section>
  <section className="panel"><div className="panel-head"><div><h3>Recent bookings</h3><p>Latest service activity</p></div></div><div className="table-wrap"><table><thead><tr><th>ID</th><th>Customer</th><th>Vehicle</th><th>Service</th><th>Mechanic</th><th>Status</th><th>Amount</th><th>Date</th></tr></thead><tbody>{data.recentBookings.map(b=><tr key={b._id}><td className="mono">{b.bookingId}</td><td>{b.customer?.name}</td><td>{b.vehicle?.brand} {b.vehicle?.model}</td><td>{b.service}</td><td>{b.mechanic?.name||'Unassigned'}</td><td><StatusBadge status={b.status}/></td><td>{money(b.amount)}</td><td>{shortDate(b.bookingDate)}</td></tr>)}</tbody></table></div></section>
 </div>
}
