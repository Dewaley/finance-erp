'use client';
import {createContext,useContext,useState,ReactNode} from 'react';
import {DemoState} from './mock';
const initial:DemoState={role:'Admin',hub:'Lagos',loading:false,error:false,empty:false,delay:500,unauthorized:false};
const Ctx=createContext<{state:DemoState;setState:(s:DemoState)=>void}>({state:initial,setState:()=>{}});
export const AppProvider=({children}:{children:ReactNode})=>{const [state,setState]=useState(initial);return <Ctx.Provider value={{state,setState}}>{children}</Ctx.Provider>};
export const useApp=()=>useContext(Ctx);
export const initialDemoState=initial;
