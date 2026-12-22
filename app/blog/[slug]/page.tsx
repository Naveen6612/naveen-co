import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { articles } from '@/lib/data';
export function generateStaticParams(){return articles.map(a=>({slug:a.slug}));}
export default async function ArticlePage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const article=articles.find(a=>a.slug===slug);if(!article)notFound();return <main className="subpage article-page"><Link href="/blog" className="back-link"><ArrowLeft size={15}/> All writing</Link><header className="article-header"><span className="stat-kicker">{new Date(article.date+'T00:00:00').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})} · {article.readTime}</span><h1>{article.title}</h1><p>{article.excerpt}</p><div className="tag-list">{article.tags.map(t=><span key={t}>{t}</span>)}</div></header><div className="article-content">{article.content.map((p,i)=><p key={i}>{p}</p>)}</div><div className="article-end"><span>END OF NOTE</span><Link href="/blog">Read another article →</Link></div></main>}
