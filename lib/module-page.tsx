'use client';
import {useEffect,useState} from 'react';
import {moduleRecords} from './mock';
import {useApp} from './store';

type Row={id:string;record:string;status:string};

export function ModulePage({title,route}:{title:string;route:string}){
  const {state}=useApp();
  const [rows,setRows]=useState<Row[]|null>(null);
  useEffect(()=>{setRows(null);const t=setTimeout(()=>{setRows((moduleRecords[route]??[]) as Row[])},state.delay);return()=>clearTimeout(t)},[route,state.delay]);

  if(state.loading||rows===null)return <div className='card' data-testid='loading-state'>Loading {title}...</div>;
  if(state.unauthorized)return <div className='card'>Unauthorized for role {state.role}</div>;
  if(state.error)return <div className='card' data-testid='error-state'>Error loading {title}. <button onClick={()=>setRows([...(moduleRecords[route] as Row[])])}>Retry</button></div>;
  const visible=state.empty?[]:rows;
  if(visible.length===0)return <div className='card' data-testid='empty-state'>No data for {title}</div>;
  return <div className='grid'><div className='card'><h1>{title}</h1><p>Hub: {state.hub} | Role: {state.role}</p></div><div className='card'><table className='table'><thead><tr><th>Record</th><th>Status</th></tr></thead><tbody>{visible.map(r=><tr key={r.id}><td>{r.record}</td><td><span className={`badge ${r.status==='Active'?'ok':r.status==='Pending'?'warn':'bad'}`}>{r.status}</span></td></tr>)}</tbody></table></div></div>}
