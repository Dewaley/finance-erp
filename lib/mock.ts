export type Role='Admin'|'Finance'|'Management'|'Hub Manager'|'Staff';
export type DemoState={role:Role;hub:string;loading:boolean;error:boolean;empty:boolean;delay:number};
export const hubs=['Lagos','Abuja','Port Harcourt'];
export const routes=['/dashboard','/cashbook','/general-ledger','/assets','/staff-payroll','/inventory','/payment-requisitions','/petty-cash','/tax-compliance','/invoices','/reports','/settings','/demo-test'];
export const metrics=[['Total Cash Balance',48200000],['Total Revenue',9120000],['Total Expenses',4760000],['Outstanding Requests',18],['Low Stock Alerts',6],['Active Staff',74],['VAT Payable',670000],['WHT Summary',312000]];
