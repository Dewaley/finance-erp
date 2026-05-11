import './globals.css';import Link from 'next/link';import {AppProvider} from '@/lib/store';import {routes} from '@/lib/mock';import {Topbar} from '@/lib/topbar';
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


export default function RootLayout({children}:{children:React.ReactNode}){return <html className={cn("font-sans", geist.variable)}><body><AppProvider><div className='layout'><aside className='sidebar'><h2>Synergy ERP</h2>{routes.map(r=><div key={r}><Link href={r}>{r.replace('/','')||'home'}</Link></div>)}</aside><main className='main'><Topbar/><section className='content'>{children}</section></main></div></AppProvider></body></html>}
