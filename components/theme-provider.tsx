'use client';
import { createContext, useContext, useEffect, useState } from 'react';
type Theme = 'light' | 'dark';
const ThemeContext = createContext<{theme:Theme; toggle:()=>void}>({theme:'dark',toggle:()=>{}});
export function ThemeProvider({children}:{children:React.ReactNode}) {
  const [theme,setTheme] = useState<Theme>('dark');
  useEffect(()=>{ const saved=localStorage.getItem('naveen-theme'); if(saved==='light'||saved==='dark') setTheme(saved); },[]);
  useEffect(()=>{ document.documentElement.dataset.theme=theme; localStorage.setItem('naveen-theme',theme); },[theme]);
  return <ThemeContext.Provider value={{theme,toggle:()=>setTheme(t=>t==='dark'?'light':'dark')}}>{children}</ThemeContext.Provider>;
}
export function ThemeToggle(){ const {theme,toggle}=useContext(ThemeContext); return <button className="theme-toggle" onClick={toggle} aria-label="Toggle color theme">{theme==='dark'?'☼':'☾'} <span>{theme==='dark'?'Light':'Dark'}</span></button>; }
