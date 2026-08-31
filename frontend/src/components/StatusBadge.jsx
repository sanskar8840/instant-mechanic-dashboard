export default function StatusBadge({status}){return <span className={`badge status-${String(status).toLowerCase().replaceAll(' ','-')}`}>{status}</span>}
