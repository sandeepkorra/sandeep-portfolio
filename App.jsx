import React, { useEffect, useState } from 'react'
import { NavLink, Link, Route, Routes, useLocation } from 'react-router-dom'

const profile = '/images/profile.jpeg'
const projects = [
  {
    number: '01', name: 'Weather Dashboard', type: 'Personal project', stack: 'MERN / React',
    description: 'A location-based weather experience. Enter a PIN code to view current conditions and a five-day forecast for the selected place.',
    features: ['PIN-code weather search', 'Current conditions and forecast', 'Location-based results'],
    github: 'https://github.com/sandeepkorra/weather-dashboard',
    tone: 'ocean', symbol: '☁'
  },
  {
    number: '02', name: 'Aarogya Drishti', type: '5-member team project', stack: 'MERN Stack',
    description: 'A community-focused healthcare platform concept designed to make care information and digital services easier to reach.',
    features: ['AI-assisted patient registration concept', 'Live video consultation concept', 'AI scanning feature concept'],
    github: 'https://github.com/sandeepkorra/Aarogya-drishti',
    team: 'Korra Sahadev · Korra Ram Kumar · Kankipati Navyasri · Gollori Vagdevi · Jeeva Ratnam',
    tone: 'mint', symbol: '✚'
  },
  {
    number: '03', name: 'ASR FinGame Simulator', type: '2-member team project', stack: 'MERN Stack',
    description: 'A financial awareness and literacy simulator that helps students explore monthly budgeting, savings, and financial schemes.',
    features: ['Monthly savings and expense calculation', 'Interactive learning simulator', 'Post Office schemes and bank interest learning'],
    github: 'https://github.com/sandeepkorra/ASR-FINGAME',
    team: 'Korra Sahadev · Duppa Tejesh',
    tone: 'sand', symbol: '₹'
  },
  {
    number: '04', name: 'ASR Job Alert', type: 'District-focused project', stack: 'MERN Stack',
    description: 'A youth empowerment initiative for Alluri Sitharama Raju District, helping students receive notifications for selected job categories.',
    features: ['Choose preferred job categories', 'Relevant job notifications', 'Youth opportunity discovery'],
    github: 'https://github.com/sandeepkorra/ASR-JOB-ALERT',
    tone: 'sky', symbol: '↗'
  }
]

function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setOpen(false), [location])
  const nav = [['Home','/'],['About','/about'],['Projects','/projects'],['Education','/education'],['Contact','/contact']]
  return <header className="header">
    <Link to="/" className="brand"><span className="brand-mark">KS</span><span>Korra <b>Sahadev</b><small>FULL-STACK DEVELOPER</small></span></Link>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? '✕' : '☰'}</button>
    <nav className={open ? 'nav open' : 'nav'}>
      {nav.map(([label,path]) => <NavLink key={path} to={path} end={path==='/'}>{label}</NavLink>)}
      <a className="nav-cta" href="mailto:sandeepkorra16@gmail.com">Let's talk <span>↗</span></a>
    </nav>
  </header>
}

function Footer() {
  return <footer className="footer"><div><span className="brand-mark small">KS</span><span>Designed with curiosity, built with care.</span></div><span>© {new Date().getFullYear()} Korra Sahadev</span></footer>
}

function PageShell({ children }) {
  return <><Header/><main>{children}</main><Footer/></>
}

function SectionTitle({ eyebrow, title, text }) {
  return <div className="section-title"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>
}

function Home() {
  return <PageShell>
    <section className="hero">
      <div className="hero-bg"><span className="sun-orb"/><span className="wave wave-one"/><span className="wave wave-two"/><span className="leaf leaf-one">✦</span><span className="leaf leaf-two">✧</span></div>
      <div className="hero-content">
        <div className="availability"><span/> OPEN TO FULL-TIME OPPORTUNITIES</div>
        <p className="hello">Hello, I'm</p>
        <h1>Korra <em>Sahadev.</em></h1>
        <h2>Aspiring Full-Stack Developer <span>✳</span></h2>
        <p className="hero-copy">I build useful, accessible web experiences and enjoy turning ideas into practical digital products — one thoughtful line of code at a time.</p>
        <div className="hero-actions"><Link className="button primary" to="/projects">Explore my work <span>↗</span></Link><a className="button secondary" href="/Sahadev-Resume.pdf" onClick={e=>{e.preventDefault(); alert('Add your resume PDF to the public folder and name it Sahadev-Resume.pdf to enable this link.')}}>View resume ↓</a></div>
        <div className="social-row"><a href="https://github.com/sandeepkorra" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/sahadev-korra-801018438" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://www.careerezi.com/u/sandeepkorra" target="_blank" rel="noreferrer">CareerEzi ↗</a></div>
      </div>
      <div className="hero-photo-wrap"><div className="photo-halo"/><img className="hero-photo" src={profile} alt="Korra Sahadev, profile portrait"/><div className="photo-note"><span>📍</span><div><b>Visakhapatnam</b><small>Andhra Pradesh, India</small></div></div><div className="float-tag">Learning · Building · Growing</div></div>
      <div className="scroll-cue">SCROLL TO EXPLORE <span>↓</span></div>
    </section>

    <section className="intro-strip"><div className="intro-label">A LITTLE ABOUT ME</div><p>Commerce graduate. AI fellowship trainee. Developer in progress. <b>Always curious about what technology can make possible.</b></p><Link to="/about">More about me ↗</Link></section>

    <section className="section skills-preview">
      <SectionTitle eyebrow="MY TOOLKIT" title="Tools I’m growing with" text="A practical mix of front-end, back-end, and developer tools."/>
      <div className="skill-grid">{[['HTML','Markup'],['CSS','Styling'],['JavaScript','Programming'],['React.js','Frontend'],['Node.js','Backend'],['Express.js','API development'],['MongoDB','Database'],['Python','Programming'],['Git & GitHub','Version control']].map(([s,d],i)=><div className="skill-chip" key={s}><span className="skill-dot">{String(i+1).padStart(2,'0')}</span><b>{s}</b><small>{d}</small></div>)}</div>
    </section>

    <section className="section featured-section">
      <div className="section-heading-row"><SectionTitle eyebrow="SELECTED WORK" title="Projects with a purpose" text="A few ideas I’ve helped bring to life."/></div>
      <div className="project-grid">{projects.slice(0,3).map(p=><ProjectCard key={p.number} project={p}/>)}</div>
      <div className="center-action"><Link className="button secondary" to="/projects">See all projects ↗</Link></div>
    </section>

    <section className="quote-band"><span className="quote-mark">“</span><p>Small steps, consistent learning, and meaningful projects — that’s how I’m building my future in technology.</p><span className="quote-credit">KORRA SAHADEV</span></section>
  </PageShell>
}

function ProjectCard({ project:p }) {
  return <article className={`project-card ${p.tone}`}>
    <div className="project-card-top"><span className="project-number">{p.number} / PROJECT</span><span className="project-symbol">{p.symbol}</span></div>
    <div className="project-art"><div className="art-circle"/><span>{p.symbol}</span><small>{p.stack}</small></div>
    <div className="project-info"><span className="project-type">{p.type}</span><h3>{p.name}</h3><p>{p.description}</p><div className="tag-row"><span>{p.stack}</span><span>Case study</span></div><Link to={`/projects/${p.number}`} className="text-link">Explore project <span>↗</span></Link></div>
  </article>
}

function About() {
  return <PageShell><PageHero eyebrow="THE PERSON BEHIND THE CODE" title={<>Curious mind.<br/><em>Practical builder.</em></>} text="A little about my journey, what I’m learning, and the kind of work I want to create."/>
    <section className="section about-layout"><div className="about-image"><img src={profile} alt="Korra Sahadev"/><div className="image-caption">Korra Sahadev · Visakhapatnam</div></div><div className="about-copy"><span className="eyebrow">MY INTRODUCTION</span><h2>Building my path into <em>technology.</em></h2><p>I am an aspiring Full Stack Developer with an interest in web development and emerging technologies. My learning journey combines a background in Commerce with hands-on software development training.</p><p>I enjoy learning by building: creating projects, exploring how systems work, solving practical problems, and improving my skills through collaboration.</p><p>Currently, I am pursuing AI Aarohan training at YTC Chintapalli, in collaboration with ITDA Paderu and Fynity Innovations.</p><div className="quick-facts"><div><b>04+</b><small>Projects listed</small></div><div><b>MERN</b><small>Learning stack</small></div><div><b>02</b><small>Languages · Telugu & English</small></div></div></div></section>
    <section className="section values-section"><SectionTitle eyebrow="WHAT DRIVES ME" title="How I like to work"/><div className="value-grid">{[['01','Learn continuously','I approach new tools with curiosity and a willingness to practise.'],['02','Build for people','I’m interested in technology that solves real problems in communities.'],['03','Grow together','Team projects help me share ideas, listen, and learn from others.']].map(x=><div className="value-card" key={x[0]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></div>)}</div></section>
  </PageShell>
}

function PageHero({ eyebrow, title, text }) {
  return <section className="page-hero"><div className="page-hero-sky"/><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{text}</p><span className="page-hero-wave">〰</span></section>
}

function Projects() {
  return <PageShell><PageHero eyebrow="THINGS I’VE WORKED ON" title={<>Ideas into <em>experiences.</em></>} text="A selection of personal and collaborative projects focused on practical learning and community needs."/>
    <section className="section all-projects"><div className="project-grid">{projects.map(p=><ProjectCard key={p.number} project={p}/>)}</div><p className="project-disclaimer">Project descriptions reflect the information provided. Features are presented as project goals or concepts where implementation status has not been independently verified.</p></section>
  </PageShell>
}

function ProjectDetail() {
  const { pathname } = useLocation()
  const number = pathname.split('/').pop()
  const p = projects.find(x=>x.number===number)
  if (!p) return <PageShell><div className="not-found"><h1>Project not found</h1><Link to="/projects">Back to projects</Link></div></PageShell>
  return <PageShell><PageHero eyebrow={`PROJECT ${p.number} · ${p.type.toUpperCase()}`} title={<>{p.name.split(' ').slice(0,-1).join(' ')} <em>{p.name.split(' ').slice(-1)}</em></>} text={p.description}/>
    <section className="section detail-layout"><div className={`detail-art ${p.tone}`}><span>{p.symbol}</span><small>{p.stack}</small></div><div className="detail-copy"><span className="eyebrow">PROJECT OVERVIEW</span><h2>What it is about</h2><p>{p.description}</p><h3>Key areas</h3><ul>{p.features.map(f=><li key={f}>{f}</li>)}</ul>{p.team&&<><h3>Team members</h3><p>{p.team}</p></>}<div className="detail-actions"><a className="button primary" href={p.github} target="_blank" rel="noreferrer">View GitHub repository ↗</a><Link className="button secondary" to="/projects">Back to projects</Link></div></div></section>
  </PageShell>
}

function Education() {
  const items = [
    ['2025','Postgraduate','M.Com · Commerce','DRVS Govt. Degree and PG College, Maddilapalem, Visakhapatnam','Completed'],
    ['2023','Undergraduate','B.Com · Commerce','DRVS Govt. Degree and PG College, Maddilapalem, Visakhapatnam','Completed'],
    ['Current','AI Fellowship Training','AI Aarohan Training','YTC Chintapalli · Collaboration of ITDA Paderu and Fynity Innovations','Pursuing'],
    ['2026','Certifications','Learning MongoDB','Infosys Springboard · 21 November 2026','Completed'],
    ['2026','Certifications','Server-side Programming with Node.js for Beginners','Infosys Springboard · 20 November 2026','Completed']
  ]
  return <PageShell><PageHero eyebrow="LEARNING JOURNEY" title={<>Grounded in learning.<br/><em>Growing through practice.</em></>} text="My education combines commerce studies, structured training, and hands-on technology learning."/>
    <section className="section education-section"><SectionTitle eyebrow="EDUCATION & TRAINING" title="The journey so far"/><div className="timeline">{items.map((x,i)=><div className="timeline-item" key={i}><div className="timeline-date">{x[0]}</div><div className="timeline-marker"/><div className="timeline-card"><span className="eyebrow">{x[1]}</span><h3>{x[2]}</h3><p>{x[3]}</p><span className="status-pill">{x[4]}</span></div></div>)}</div></section>
    <section className="section skills-preview"><SectionTitle eyebrow="TECHNICAL SKILLS" title="Currently learning and using"/><div className="skill-grid">{['HTML','CSS','JavaScript','React.js','Python','Node.js','Express.js','MongoDB','Git','GitHub','VS Code','Antigravity'].map((s,i)=><div className="skill-chip" key={s}><span className="skill-dot">{String(i+1).padStart(2,'0')}</span><b>{s}</b><small>{i<9?'Technology':'Developer tool'}</small></div>)}</div></section>
  </PageShell>
}

function Contact() {
  return <PageShell><PageHero eyebrow="LET’S CONNECT" title={<>Good ideas start<br/><em>with a conversation.</em></>} text="Interested in opportunities, collaboration, or sharing ideas? Feel free to reach out."/>
    <section className="section contact-layout"><div className="contact-card"><span className="eyebrow">GET IN TOUCH</span><h2>Let’s make something <em>useful.</em></h2><p>Email is the best way to contact me. You can also find my work and professional profile through the links.</p><a className="email-link" href="mailto:sandeepkorra16@gmail.com">sandeepkorra16@gmail.com ↗</a><div className="contact-links"><a href="https://github.com/sandeepkorra" target="_blank" rel="noreferrer">GitHub <span>↗</span></a><a href="https://www.linkedin.com/in/sahadev-korra-801018438" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a><a href="https://www.careerezi.com/u/sandeepkorra" target="_blank" rel="noreferrer">CareerEzi <span>↗</span></a></div></div><div className="contact-side"><div className="contact-sun">☼</div><h3>Based in</h3><p>Visakhapatnam, Andhra Pradesh, India</p><h3>Languages</h3><p>Telugu · English</p><h3>Availability</h3><p>Open to full-time opportunities</p></div></section>
  </PageShell>
}

export default function App() {
  useEffect(() => { window.scrollTo(0,0) }, [])
  return <Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/projects" element={<Projects/>}/><Route path="/projects/:id" element={<ProjectDetail/>}/><Route path="/education" element={<Education/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<PageShell><div className="not-found"><h1>Page not found</h1><Link to="/">Return home</Link></div></PageShell>}/></Routes>
}