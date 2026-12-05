'use client'

import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Box, Braces, Check, ChevronUp, Code2, Cpu, Layers3, Mail, Menu, Moon, Send, Shield, Sparkles, Sun, X } from 'lucide-react'

type Project = {
  name: string
  category: string
  status?: string
  summary: string
  detail: string
  stack: string[]
  features: string[]
  visual: string
}

const sections = ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Certifications', 'Contact']
const projects: Project[] = [
  { name: 'Misinformation Detection Platform', category: 'AI · FACT CHECKING', summary: 'A fact-checking platform that evaluates claims, articles, URLs, images, and documents against retrieved evidence.', detail: 'An AI-powered misinformation detection experience using NVIDIA-hosted LLM inference and DuckDuckGo evidence retrieval. It supports OCR and document processing, evidence-based assessments, confidence scores, source credibility indicators, and six verdicts: True, False, Misleading, Partially True, Satire, and Unverified. Authentication, role-based access, an admin dashboard, and audit logging round out the platform.', stack: ['NVIDIA API', 'LLMs', 'DuckDuckGo', 'OCR', 'Document Processing'], features: ['Claim and URL analysis', 'Evidence-backed verdicts', 'Image and document processing', 'Admin tools and audit logs'], visual: 'verify' },
  { name: 'REACT SecureComm AI', category: 'CYBERSECURITY · FULL-STACK', status: 'IN DEVELOPMENT', summary: 'A secure communication platform combining encryption, AI threat detection, and adaptive defense mechanisms.', detail: 'A major project currently under development exploring secure messaging and intelligent cybersecurity. The platform brings encrypted communication together with threat detection, moving target defense, and role-based security controls. Research areas include deep reinforcement learning and post-quantum cryptography.', stack: ['React', 'TypeScript', 'Node.js', 'FastAPI', 'PostgreSQL', 'Socket.IO', 'TensorFlow'], features: ['AES-256-GCM encryption', 'Secure text and voice messaging', 'File transfer and threat monitoring', 'Moving Target Defense research'], visual: 'secure' },
  { name: 'LegalGPT', category: 'AI · LEGAL TECHNOLOGY', summary: 'A RAG-powered legal assistance system for grounded answers and document workflows.', detail: 'A legal information assistant built around retrieval-augmented generation. It supports context-grounded question answering, document analysis, contract drafting, PDF and DOCX parsing, advocate search, email integration, authentication, and automated PDF generation.', stack: ['Python', 'Flask', 'LangChain', 'Ollama', 'ChromaDB', 'SQLite'], features: ['Context-grounded legal Q&A', 'PDF and DOCX parsing', 'Contract drafting and PDF output', 'Document retrieval with ChromaDB'], visual: 'legal' },
  { name: 'SkillUp AI', category: 'AI · INTERVIEW PREP', summary: 'An interactive interview practice platform with feedback and candidate performance views.', detail: 'A smart interview preparation experience with a mock interview interface, resume upload, browser-based speech recognition, webcam integration, performance analytics, confidence indicators, interview reports, and candidate and admin dashboards.', stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'TanStack Start'], features: ['Mock interview interface', 'Speech and webcam support', 'Performance analytics', 'Candidate and admin views'], visual: 'skillup' },
  { name: 'Bonafide Generator', category: 'FULL-STACK · AUTOMATION', summary: 'A web-based certificate automation system designed to simplify administrative processing.', detail: 'A certificate generation application with a clean workflow, PHP and MySQL backend integration, print-ready output, and database-backed information management. The project reduced manual certificate processing time by approximately 70%.', stack: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'], features: ['Automated certificate generation', 'Print-ready certificate output', 'Database-backed records', 'Reduced manual processing time'], visual: 'bonafide' },
]

const skillGroups = [
  { name: 'Languages', icon: Braces, items: ['JavaScript (ES6+)', 'Python', 'Java', 'TypeScript · learning'] },
  { name: 'Frontend', icon: Layers3, items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite', 'Framer Motion'] },
  { name: 'Backend & data', icon: Code2, items: ['Node.js', 'Express.js', 'FastAPI', 'Flask', 'PHP', 'MongoDB', 'PostgreSQL', 'MySQL', 'SQLite', 'ChromaDB'] },
  { name: 'AI & machine learning', icon: Sparkles, items: ['LLMs', 'RAG', 'LangChain', 'Ollama', 'NVIDIA API', 'Scikit-learn', 'TensorFlow', 'OCR', 'AI automation'] },
  { name: 'Tools & security', icon: Shield, items: ['Git', 'GitHub', 'VS Code', 'Chrome DevTools', 'Claude AI', 'GitHub Pages', 'JWT', 'Socket.IO', 'WebSockets'] },
  { name: 'Engineering', icon: Cpu, items: ['REST APIs', 'Responsive design', 'Performance optimization', 'Debugging', 'Component architecture'] },
]
const certifications = ['MERN Full Stack Development', 'Python · HackerRank', 'Java · Wipro', 'Data Analytics · Infosys', 'Claude 101 · Anthropic', 'AI Fluency: Framework & Foundations · Anthropic', 'AI Fluency for Students · Anthropic', 'Google Prompting Essentials Specialization']
const strengths = ['Analytical thinking', 'Problem solving', 'Fast learning', 'Attention to detail', 'Team collaboration', 'Written & spoken communication']

function BrandMark() {
  return <a href="#home" className="brand" aria-label="Pati Sravya home"><span className="brand-icon">PS</span><span>PATI SRAVYA<span className="brand-dot">.</span></span></a>
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <div className="section-heading reveal"><span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>
}

export default function Portfolio() {
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [light, setLight] = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)
  const [selected, setSelected] = useState<Project | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const roles = useMemo(() => ['Frontend Developer', 'Full-Stack Developer', 'AI Application Developer', 'Software Engineer'], [])

  useEffect(() => {
    document.documentElement.classList.toggle('light', light)
  }, [light])
  useEffect(() => {
    const timer = window.setInterval(() => setRoleIndex((index) => (index + 1) % roles.length), 2800)
    return () => window.clearInterval(timer)
  }, [roles.length])
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id)
          entry.target.querySelectorAll('.reveal').forEach((node) => node.classList.add('is-visible'))
        }
      })
    }, { rootMargin: '-30% 0px -55% 0px', threshold: 0 })
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section))
    const revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target) }
    }), { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach((node) => revealObserver.observe(node))
    return () => { observer.disconnect(); revealObserver.disconnect() }
  }, [])
  useEffect(() => {
    if (!selected) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setSelected(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected])

  function requestResume() {
    window.location.href = 'mailto:patisravya@gmail.com?subject=Resume%20request'
  }
  function handleContact(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    const data = new FormData(form)
    const subject = encodeURIComponent(String(data.get('subject')))
    const body = encodeURIComponent(`From: ${data.get('name')} (${data.get('email')})\n\n${data.get('message')}`)
    window.location.href = `mailto:patisravya@gmail.com?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <div className="portfolio-shell">
      <header className="site-header">
        <div className="nav-inner"><BrandMark />
          <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
            {sections.map((item) => <a key={item} href={`#${item.toLowerCase()}`} className={active === item.toLowerCase() ? 'nav-active' : ''} onClick={() => setMenuOpen(false)}>{item}</a>)}
          </nav>
          <div className="nav-actions"><button className="icon-button theme-toggle" onClick={() => setLight(!light)} aria-label={`Switch to ${light ? 'dark' : 'light'} mode`}>{light ? <Moon size={17} /> : <Sun size={17} />}</button><button className="nav-resume" onClick={requestResume}>Resume <ArrowUpRight size={14} /></button><button className="icon-button menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button></div>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-orbit orbit-one" aria-hidden="true" /><div className="hero-orbit orbit-two" aria-hidden="true" />
          <div className="hero-content">
            <div className="availability"><span className="availability-pulse" /> OPEN TO OPPORTUNITIES</div>
            <p className="hero-pretitle">Hello, I&apos;m</p>
            <h1>Hey, I&apos;m <span>Pati Sravya</span><i>.</i></h1>
            <div className="hero-role-line"><span className="role-bracket">&lt;</span><span className="role-text" key={roleIndex}>{roles[roleIndex]}</span><span className="role-bracket">/&gt;</span></div>
            <p className="hero-copy">Building intelligent digital experiences through thoughtful frontend engineering, full-stack craft, and applied AI.</p>
            <div className="hero-actions"><a href="#projects" className="button-primary">Explore my work <ArrowRight size={16} /></a><a href="#contact" className="button-quiet">Let&apos;s connect <ArrowUpRight size={15} /></a></div>
            <div className="hero-socials"><a href="https://github.com/patisravya" target="_blank" rel="noreferrer" aria-label="GitHub profile"><Code2 size={17} /></a><a href="https://linkedin.com/in/pati-sravya-ba02562ab" target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><span className="linkedin-mark">in</span></a><span className="social-rule" /><span className="social-location">Hanamkonda, India</span></div>
          </div>
          <div className="hero-visual"><div className="visual-frame"><Image src="/portfolio-hero.png" alt="A layered glass interface with code-inspired panels and luminous technology details" fill priority sizes="(max-width: 900px) 90vw, 52vw" className="hero-image" /><div className="visual-shade" /><div className="code-card"><div className="code-card-top"><span className="code-dots"><i /><i /><i /></span><span>sravya.dev / profile.ts</span></div><div className="code-lines"><span><b>01</b> <em>const</em> builder = {'{'}</span><span><b>02</b> &nbsp;craft: <strong>&apos;digital experiences&apos;</strong>,</span><span><b>03</b> &nbsp;focus: [<strong>&apos;AI&apos;</strong>, <strong>&apos;full-stack&apos;</strong>],</span><span><b>04</b> &nbsp;mindset: <strong>&apos;always learning&apos;</strong></span><span><b>05</b> {'}'}</span></div><div className="code-card-footer"><span className="footer-status" /> Available for opportunities</div></div><div className="visual-chip chip-ai"><Sparkles size={14} /> AI / ML</div><div className="visual-chip chip-code"><Code2 size={14} /> CREATIVE ENGINEERING</div></div><div className="hero-caption"><span>DESIGNING WITH INTENT</span><span>01 — 05</span></div></div>
          <a className="scroll-cue" href="#about" aria-label="Scroll to about section"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
          <div className="hero-index">PORTFOLIO&nbsp; / &nbsp;2026</div>
        </section>

        <section className="section about-section" id="about"><div className="section-container"><SectionHeading eyebrow="A LITTLE ABOUT ME" title="Curiosity, meet craft." description="A computer science student who loves turning ambitious ideas into practical, polished products." />
          <div className="about-layout"><div className="about-copy reveal"><p className="lead-copy">I&apos;m a Computer Science and Engineering student with hands-on experience building responsive web applications and AI-powered solutions.</p><p>My interests span frontend engineering, full-stack development, artificial intelligence, and cybersecurity. I enjoy solving problems, learning emerging technologies, and creating practical applications with meaningful impact.</p><p>I&apos;m continuously growing my technical toolkit and looking for opportunities to contribute to thoughtful, innovative software products.</p><button className="text-link" onClick={requestResume}>Ask me for my resume <ArrowUpRight size={15} /></button></div>
            <div className="about-highlights">{[{ icon: Code2, title: 'Frontend & Full-Stack', copy: 'Responsive, reusable interfaces backed by practical application engineering.' }, { icon: Sparkles, title: 'AI & Intelligent Apps', copy: 'Exploring LLMs, RAG, and intelligent automation in useful products.' }, { icon: Shield, title: 'Problem Solving', copy: 'Breaking complex challenges into clear, user-focused solutions.' }].map(({ icon: Icon, title, copy }, index) => <article className="highlight-card reveal" key={title}><span className="highlight-icon"><Icon size={19} /></span><div><h3>{title}</h3><p>{copy}</p></div><span className="highlight-number">0{index + 1}</span></article>)}</div></div>
        </div></section>

        <section className="section skills-section" id="skills"><div className="section-container"><SectionHeading eyebrow="MY TECHNICAL TOOLKIT" title="Tools for the build." description="A growing, hands-on toolkit for shipping across the stack and exploring what comes next." /><div className="skills-grid">{skillGroups.map(({ name, icon: Icon, items }) => <article className="skill-card reveal" key={name}><div className="skill-card-head"><span className="skill-icon"><Icon size={18} /></span><h3>{name}</h3></div><div className="skill-tags">{items.map((item) => <span key={item}>{item}</span>)}</div></article>)}</div></div></section>

        <section className="section projects-section" id="projects"><div className="section-container"><div className="projects-heading"><h2>Projects</h2></div><div className="project-grid">{projects.map((project, index) => <article className={`project-card project-${project.visual} reveal`} key={project.name}><div className="project-open"><span className="project-visual"><span className="visual-index">0{index + 1}</span><span className={`project-art art-${project.visual}`} aria-hidden="true">{project.visual === 'verify' && <><span className="verify-ring"><Check size={32} /></span><span className="art-label">CLAIM ANALYSIS</span><span className="art-bars"><i /><i /><i /><i /></span></>}{project.visual === 'secure' && <><span className="shield-visual"><Shield size={42} /></span><span className="secure-lines"><i /><i /><i /></span><span className="art-label">ENCRYPTED CHANNEL</span></>}{project.visual === 'legal' && <><span className="document-visual"><span /><span /><span /><span /><span /></span><span className="legal-seal">§</span></>}{project.visual === 'skillup' && <><span className="skillup-window"><i /><i /><i /><b /><b /><b /></span><span className="skillup-spark"><Sparkles size={20} /></span></>}{project.visual === 'bonafide' && <><span className="certificate-visual"><i /><b>BS</b><i /><i /></span><span className="certificate-check"><Check size={13} /></span></>}</span></span><span className="project-info"><span className="project-title-row"><Box className="project-package-icon" size={20} aria-hidden="true" /><button className="project-title-button" type="button" onClick={() => setSelected(project)} aria-label={`View details for ${project.name}`}>{project.name}</button>{project.status && <small>{project.status}</small>}</span><span className="project-summary">{project.summary}</span><span className="project-tags">{project.stack.slice(0, 4).map((tech) => <i key={tech}>{tech}</i>)}</span><span className="project-footer"><span className="project-category">{project.category}</span><button className="project-footer-action" type="button" onClick={() => setSelected(project)} aria-label={`View details for ${project.name}`}>View details <ArrowUpRight size={14} /></button></span></span></div></article>)}</div><p className="project-note reveal"><span className="note-indicator" /> Repository and live demo links aren&apos;t listed where they haven&apos;t been provided.</p></div></section>

        <section className="section experience-section" id="experience"><div className="section-container"><SectionHeading eyebrow="EXPERIENCE & PROFESSIONAL LEARNING" title="Learning by doing." description="Virtual job simulations that brought real-world workflows into focus." /><div className="timeline">{[{ title: 'Software Engineering Job Simulation', org: 'JPMorgan Chase · Forage', date: 'January 2026', description: ['Built REST API integrations', 'Debugged application workflows', 'Worked through simulated production constraints', 'Practiced software engineering problem-solving'] }, { title: 'Product Management Job Simulation', org: 'Forage', date: 'August 2025', description: ['Conducted KPI analysis', 'Evaluated product information', 'Presented data-driven recommendations to mock stakeholders'] }, { title: 'Data Analytics Job Simulation', org: 'Deloitte · Forage', date: 'June 2025', description: ['Applied structured data analysis techniques', 'Worked with real-world business datasets', 'Practiced analytical problem-solving'] }].map((item, index) => <article className="timeline-item reveal" key={item.title}><div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span></div><div className="timeline-card"><div className="timeline-top"><div><span className="experience-label">VIRTUAL JOB SIMULATION</span><h3>{item.title}</h3><p className="experience-org">{item.org}</p></div><time>{item.date}</time></div><ul>{item.description.map((line) => <li key={line}>{line}</li>)}</ul></div></article>)}</div><p className="experience-disclaimer">These are virtual job simulations completed through Forage, not conventional employment or internships.</p></div></section>

        <section className="section education-section" id="education"><div className="section-container"><SectionHeading eyebrow="MY ACADEMIC BACKGROUND" title="Grounded in the fundamentals." /><div className="education-grid"><article className="education-card reveal"><span className="education-mark">B.Tech</span><div><span className="experience-label">UNDERGRADUATE</span><h3>Computer Science and Engineering</h3><p>Sumathi Reddy Institute of Technology for Women</p></div><span className="education-arrow"><ArrowUpRight size={17} /></span></article><article className="education-card reveal"><span className="education-mark">MPC</span><div><span className="experience-label">INTERMEDIATE</span><h3>Mathematics, Physics & Chemistry</h3><p>Board of Intermediate Education, Telangana</p></div><span className="education-arrow"><ArrowUpRight size={17} /></span></article></div></div></section>

        <section className="section certifications-section" id="certifications"><div className="section-container"><SectionHeading eyebrow="CERTIFICATIONS & CONTINUOUS LEARNING" title="Always learning forward." description="Courses and certifications that reflect a commitment to steady growth." /><div className="cert-grid">{certifications.map((cert, index) => <article className="cert-card reveal" key={cert}><span className="cert-icon"><Check size={16} /></span><span><strong>{cert}</strong><small>Certificate link not provided</small></span><span className="cert-index">{String(index + 1).padStart(2, '0')}</span></article>)}</div></div></section>

        <section className="section strengths-section"><div className="section-container strength-layout"><div><SectionHeading eyebrow="WHAT I BRING TO THE TABLE" title="A thoughtful way of working." /></div><div className="strength-list">{strengths.map((strength, index) => <div className="strength-item reveal" key={strength}><span>{String(index + 1).padStart(2, '0')}</span><strong>{strength}</strong><ArrowDownRight size={15} /></div>)}</div></div></section>

        <section className="section contact-section" id="contact"><div className="section-container"><div className="contact-banner reveal"><div className="contact-banner-copy"><span className="eyebrow"><span className="eyebrow-dot" /> HAVE AN IDEA?</span><h2>Let&apos;s build something <span>great.</span></h2><p>I&apos;m always interested in connecting, exploring opportunities, and collaborating on innovative technology projects.</p><div className="contact-detail"><Mail size={17} /><a href="mailto:patisravya@gmail.com">patisravya@gmail.com</a></div><div className="contact-detail"><span className="location-pin" /> Hanamkonda, Telangana, India</div><div className="contact-socials"><a href="https://github.com/patisravya" target="_blank" rel="noreferrer"><Code2 size={16} /> GitHub <ArrowUpRight size={13} /></a><a href="https://linkedin.com/in/pati-sravya-ba02562ab" target="_blank" rel="noreferrer"><span className="linkedin-mark">in</span> LinkedIn <ArrowUpRight size={13} /></a></div></div><form className="contact-form" onSubmit={handleContact}><span className="form-heading">Send a note<span className="brand-dot">.</span></span><label>Full name<input name="name" autoComplete="name" placeholder="Your name" required minLength={2} /></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label><label>Subject<input name="subject" placeholder="What would you like to talk about?" required minLength={3} /></label><label>Message<textarea name="message" placeholder="A little context goes a long way..." rows={4} required minLength={10} /></label><button className="button-primary form-submit" type="submit">Open email draft <Send size={15} /></button>{submitted && <p className="form-note" role="status">Your email app should open with your message drafted. It hasn&apos;t been sent yet.</p>}<p className="form-note">This form opens your email app; it does not send or store messages.</p></form></div></div></section>
      </main>

      <footer className="site-footer"><div className="footer-main"><BrandMark /><p>Building intelligent digital experiences.</p><nav aria-label="Footer navigation">{['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}</nav><a className="back-top" href="#home" aria-label="Back to top"><ChevronUp size={18} /></a></div><div className="footer-bottom"><span>© 2026 Pati Sravya. All rights reserved.</span><span>Designed & built with curiosity <i>✳</i></span></div></footer>

      {selected && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null) }}><section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close icon-button" onClick={() => setSelected(null)} aria-label="Close project details"><X size={18} /></button><span className="eyebrow"><span className="eyebrow-dot" />{selected.category}</span><h2 id="modal-title">{selected.name}</h2>{selected.status && <span className="modal-status">{selected.status}</span>}<p>{selected.detail}</p><h3>Highlights</h3><ul>{selected.features.map((feature) => <li key={feature}><Check size={14} />{feature}</li>)}</ul><h3>Built with</h3><div className="project-tags modal-tags">{selected.stack.map((tech) => <i key={tech}>{tech}</i>)}</div><p className="modal-note">Project links haven&apos;t been provided.</p></section></div>}
      <a className="floating-email" href="mailto:patisravya@gmail.com" aria-label="Email Pati Sravya"><Mail size={17} /></a>
    </div>
  )
}
