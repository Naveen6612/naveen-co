import Link from 'next/link';
import { ThemeToggle } from './theme-provider';
export function Header(){return <header className="site-header"><Link href="/" className="wordmark">NK<span>.</span></Link><nav><a href="/#work">Work</a><Link href="/blog">Writing</Link><a href="/#activity">Activity</a><a href="/#contact">Contact</a></nav><ThemeToggle/></header>}
