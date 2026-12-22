import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Analytics } from "@vercel/analytics/next"
export const metadata:Metadata={title:'Naveen Kumar — Developer',description:'Full-stack developer exploring web technologies, Web3, cloud infrastructure, and problem solving.',metadataBase:new URL('https://naveen.example')};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" data-theme="dark" suppressHydrationWarning><body><ThemeProvider><div className="shell" id="top"><Header/>{children}<Footer/></div></ThemeProvider><Analytics/></body></html>}
