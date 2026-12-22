import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight, Github, Code2, Trophy, GitCommitHorizontal, Mail } from 'lucide-react';
import { projects, articles } from '@/lib/data';
import { GithubRepos } from '@/components/github-repos';
import CodingActivity from "@/components/coding-activity";
function SectionLabel({number,children}:{number:string;children:React.ReactNode}){return <div className="section-label"><span>{number}</span><h2>{children}</h2></div>}
export default function Home(){return <main>
  <section className="hero"><div className="eyebrow"><span className="status-dot"/> OPEN TO INTERESTING OPPORTUNITIES <span className="eyebrow-year">— 2026</span></div><h1>Hey, I’m Naveen.<br/><span>I build things</span><br/>for the web.</h1><div className="hero-bottom"><p className="hero-copy">Full-stack developer interested in scalable systems, thoughtful interfaces, and decentralized technology. Currently learning about AI and LLMs.</p><div className="hero-links"><a href="https://github.com/Naveen6612" target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={14}/></a><a href="mailto:kumarnaveen.nk2004@gmail.com"><Mail size={16}/> Get in touch <ArrowUpRight size={14}/></a></div></div><a className="scroll-cue" href="#work"><ArrowDownRight size={17}/> SCROLL TO EXPLORE</a></section>
  <section className="section" id="about"><SectionLabel number="01">A little about me</SectionLabel><div className="about-layout"><p className="about-lead">New Gen developer who enjoys turning complex ideas into useful, working software.</p><div className="about-detail"><p>I’m a self-taught developer. I love learning different tech trying to grow as a problem solver.</p><p>Favourite - Jeff Buckley</p><div className="skills"><span>TypeScript</span><span>React / Next.js</span><span>Node.js</span><span>Python</span><span>Rust</span><span>C++</span><span>Solidity</span><span>AWS</span><span>Docker</span><span>PostgreSQL</span></div></div></div></section>
  <section className="section" id="work"><SectionLabel number="02">Selected work</SectionLabel><div className="section-intro"><p>A few things I’ve built, experimented with, and learned from.</p><a href="https://github.com/Naveen6612" target="_blank" rel="noreferrer">All projects on GitHub <ArrowUpRight size={14}/></a></div><div className="project-list">{projects.map(p=><article className="project-row" key={p.name}><span className="project-number">{p.number}</span><div className="project-main"><div className="project-heading"><h3>{p.name}</h3><span>{p.year}</span></div><p>{p.description}</p><div className="tag-list">{p.stack.map(s=><span key={s}>{s}</span>)}</div></div><div className="project-actions"><a href={p.github} target="_blank" rel="noreferrer" aria-label={`${p.name} GitHub`}><Github size={17}/></a>{p.live&&<a href={p.live} target="_blank" rel="noreferrer" aria-label={`${p.name} live demo`}><ArrowUpRight size={18}/></a>}</div></article>)}</div></section>
  <section className="section" id="repositories"><SectionLabel number="03">Open source & repositories</SectionLabel><div className="section-intro"><p>Recently updated public repositories from my GitHub profile.</p><a href="https://github.com/Naveen6612" target="_blank" rel="noreferrer">github.com/Naveen6612 <ArrowUpRight size={14}/></a></div><GithubRepos/></section>
  
<section className="section" id="activity">
  <SectionLabel number="04">
    The practice of getting better
  </SectionLabel>

  {/* <div className="stats-grid">
    <a
      className="stat-card"
      href="https://github.com/Naveen6612"
      target="_blank"
      rel="noreferrer"
    >
      <Github />
      <span className="stat-kicker">CODE EVERY DAY</span>
      <h3>GitHub</h3>
      <p>Repositories, commits, and open-source work.</p>
      <span className="stat-link">
        View profile <ArrowUpRight size={14} />
      </span>
    </a>
  </div> */}

  {/* LeetCode and Codeforces contribution heatmaps */}
  <CodingActivity />

</section>

  <section className="section" id="writing"><SectionLabel number="05">Notes from the process</SectionLabel><div className="section-intro"><p>Writing about engineering, experiments, and things I’m learning.</p><Link href="/blog">All writing <ArrowUpRight size={14}/></Link></div><div className="article-list">{articles.slice(0,3).map(a=><Link href={`/blog/${a.slug}`} className="article-row" key={a.slug}><span className="article-date">{new Date(a.date+'T00:00:00').toLocaleDateString('en-US',{month:'short',year:'numeric'})}</span><div><h3>{a.title}</h3><p>{a.excerpt}</p></div><ArrowUpRight size={17}/></Link>)}</div><p className="fine-print">These are my self learning article not claiming any paper here.</p></section>
  <section className="contact-section" id="contact"><span className="stat-kicker">HAVE A PROJECT IN MIND?</span><h2>Let’s make<br/><span>something useful.</span></h2><a className="contact-link" href="mailto:kumarnaveen.nk2004@gmail.com">Get in touch <ArrowUpRight size={18}/></a><div className="social-links"><a href="https://github.com/Naveen6612" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/naveen-kumar-60357b2a2/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://leetcode.com/naveen666" target="_blank" rel="noreferrer">LeetCode ↗</a></div></section>
</main>}
