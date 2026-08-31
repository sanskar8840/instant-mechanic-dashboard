import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CalendarRange, Wrench, Users, Bell, CircleUserRound, Menu, X } from 'lucide-react';
import { useState } from 'react';

const nav=[['/','Dashboard',LayoutDashboard],['/bookings','Bookings',CalendarRange],['/mechanics','Mechanics',Wrench],['/customers','Customers',Users]];
export default function Layout({children}){
 const [open,setOpen]=useState(false);
 return <div className="app-shell">
   <aside className={`sidebar ${open?'open':''}`}>
    <div className="brand"><div className="brand-mark">IM</div><div><b>Instant Mechanic</b><span>Operations Console</span></div><button className="mobile-close" onClick={()=>setOpen(false)}><X size={20}/></button></div>
    <nav>{nav.map(([to,label,Icon])=><NavLink key={to} to={to} end={to==='/'} onClick={()=>setOpen(false)} className={({isActive})=>isActive?'nav-link active':'nav-link'}><Icon size={19}/><span>{label}</span></NavLink>)}</nav>
    <div className="sidebar-foot"><div className="live-dot"/> Live operations</div>
   </aside>
   <div className="main-wrap">
    <header className="topbar"><button className="menu-btn" onClick={()=>setOpen(true)}><Menu size={22}/></button><div><div className="eyebrow">Instant Mechanic</div><strong>Live Operations Dashboard</strong></div><div className="top-actions"><button className="icon-btn"><Bell size={19}/><span className="notify-dot"/></button><div className="profile"><CircleUserRound size={28}/><div><b>Operations Admin</b><span>admin@instantmechanic.com</span></div></div></div></header>
    <main className="content">{children}</main>
   </div>
   {open&&<div className="scrim" onClick={()=>setOpen(false)}/>}
 </div>
}
