export type Role='Admin'|'Finance'|'Management'|'Hub Manager'|'Staff';
export type DemoState={role:Role;hub:string;loading:boolean;error:boolean;empty:boolean;delay:number;unauthorized:boolean};
export const hubs=['Lagos','Abuja','Port Harcourt'];
export const routes=['/dashboard','/cashbook','/general-ledger','/assets','/staff-payroll','/inventory','/payment-requisitions','/petty-cash','/tax-compliance','/invoices','/reports','/settings','/demo-test'];
export const moduleRecords=Object.fromEntries(routes.filter(r=>r!=='/demo-test').map(r=>[r,Array.from({length:10}).map((_,i)=>({id:`${r}-${i+1}`,record:`${r.slice(1)} item ${i+1}`,status:i%4===0?'Pending':i%5===0?'Flagged':'Active'}))]));
