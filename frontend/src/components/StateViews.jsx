import { AlertTriangle, Inbox, LoaderCircle } from 'lucide-react';
export function Loading({label='Loading data...'}){return <div className="state"><LoaderCircle className="spin" size={28}/><span>{label}</span></div>}
export function ErrorState({message='Something went wrong',onRetry}){return <div className="state error"><AlertTriangle size={28}/><b>{message}</b>{onRetry&&<button className="btn" onClick={onRetry}>Retry</button>}</div>}
export function Empty({label='No records found'}){return <div className="state"><Inbox size={30}/><span>{label}</span></div>}
