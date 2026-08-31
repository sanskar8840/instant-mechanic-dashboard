import { useCallback, useEffect, useState } from 'react';
import { Search, SlidersHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';
import { getBookings, updateBookingStatus } from '../services/api';
import { money, shortDate } from '../utils/format';
import StatusBadge from '../components/StatusBadge';
import { Loading, ErrorState, Empty } from '../components/StateViews';

const statuses=['','Pending','Assigned','Mechanic On The Way','Completed','Cancelled'];
const services=['','Tyre','Battery','Towing','Engine','Repair','Maintenance','Brakes'];
export default function Bookings(){
 const [rows,setRows]=useState([]),[pagination,setPagination]=useState({page:1,pages:1,total:0}),[loading,setLoading]=useState(true),[error,setError]=useState('');
 const [filters,setFilters]=useState({search:'',status:'',service:'',sort:'bookingDate',order:'desc',page:1,limit:12});
 const load=useCallback(async()=>{try{setLoading(true);setError('');const r=await getBookings(filters);setRows(r.data);setPagination(r.pagination)}catch(e){setError(e.response?.data?.message||e.message)}finally{setLoading(false)}},[filters]);
 useEffect(()=>{const t=setTimeout(load,250);return()=>clearTimeout(t)},[load]);
 const set=(k,v)=>setFilters(f=>({...f,[k]:v,page:k==='page'?v:1}));
 const changeStatus=async(id,status)=>{try{await updateBookingStatus(id,status);load()}catch(e){alert(e.response?.data?.message||e.message)}};
 return <div><div className="page-head"><div><h1>Bookings</h1><p>Search, filter and manage live service requests.</p></div><div className="count-chip">{pagination.total} bookings</div></div>
 <div className="toolbar panel"><div className="search-box"><Search size={18}/><input placeholder="Search booking, vehicle or service..." value={filters.search} onChange={e=>set('search',e.target.value)}/></div><div className="filter"><SlidersHorizontal size={17}/><select value={filters.status} onChange={e=>set('status',e.target.value)}>{statuses.map(x=><option key={x} value={x}>{x||'All statuses'}</option>)}</select></div><select value={filters.service} onChange={e=>set('service',e.target.value)}>{services.map(x=><option key={x} value={x}>{x||'All categories'}</option>)}</select><select value={`${filters.sort}:${filters.order}`} onChange={e=>{const [sort,order]=e.target.value.split(':');setFilters(f=>({...f,sort,order,page:1}))}}><option value="bookingDate:desc">Newest first</option><option value="bookingDate:asc">Oldest first</option><option value="amount:desc">Amount high → low</option><option value="amount:asc">Amount low → high</option></select></div>
 <section className="panel table-panel">{loading?<Loading/>:error?<ErrorState message={error} onRetry={load}/>:rows.length===0?<Empty/>:<div className="table-wrap"><table><thead><tr><th>ID</th><th>Customer</th><th>Vehicle</th><th>Service</th><th>Mechanic</th><th>Status</th><th>Amount</th><th>Date / time</th><th>Update</th></tr></thead><tbody>{rows.map(b=><tr key={b._id}><td className="mono">{b.bookingId}</td><td><b>{b.customer?.name}</b><small>{b.customer?.phone}</small></td><td>{b.vehicle?.brand} {b.vehicle?.model}<small>{b.vehicle?.number}</small></td><td>{b.service}<small>{b.category}</small></td><td>{b.mechanic?.name||'Unassigned'}</td><td><StatusBadge status={b.status}/></td><td>{money(b.amount)}</td><td>{shortDate(b.bookingDate)}</td><td><select className="status-select" value={b.status} onChange={e=>changeStatus(b._id,e.target.value)}>{statuses.filter(Boolean).map(s=><option key={s}>{s}</option>)}</select></td></tr>)}</tbody></table></div>}
 <div className="pagination"><span>Page {pagination.page} of {pagination.pages}</span><div><button disabled={pagination.page<=1} onClick={()=>set('page',pagination.page-1)}><ChevronLeft size={18}/></button><button disabled={pagination.page>=pagination.pages} onClick={()=>set('page',pagination.page+1)}><ChevronRight size={18}/></button></div></div></section></div>
}
