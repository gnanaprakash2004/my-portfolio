import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import emailjs from '@emailjs/browser'
import {
  Activity, ArrowDown, ArrowUp, Award, BarChart3, Binary, Blocks, BookOpen, Bot, Boxes, Brain, BrainCircuit,
  Braces, Briefcase, CheckCircle2, ChartColumn, ChartNoAxesCombined, ChevronRight, Code2, Cpu, Database, FileSearch, ExternalLink,
  Headphones, KanbanSquare, MessageSquareCode, MonitorSmartphone, Network, ScanSearch, SlidersHorizontal,
  Sparkles, SquareTerminal, TableProperties, Waypoints, Workflow,
  GraduationCap, Mail, MapPin, Menu, Moon, Phone, Server,
  Sun, X, Wrench,
} from 'lucide-react'
import { FaAws, FaGithub, FaLinkedin } from 'react-icons/fa'
import { DiCss3Full } from 'react-icons/di'
import { VscVscode } from 'react-icons/vsc'
import {
  SiApachemaven, SiBootstrap, SiC, SiCplusplus, SiConfluence, SiEclipseide, SiExpress, SiGit, SiGithub,
  SiGitlab, SiHibernate, SiHtml5, SiJira, SiJavascript, SiJupyter, SiKeras, SiLinux,
  SiMongodb, SiMysql, SiNodedotjs, SiNumpy, SiOpenjdk, SiPandas, SiPostman,
  SiPytorch, SiPython, SiReact, SiScikitlearn, SiSpring, SiSpringboot,
  SiSonarqubeserver, SiTailwindcss, SiTensorflow,
} from 'react-icons/si'
import { personal, skills, experience, projects, achievements, certifications } from './data/portfolioData'
import CinematicBackground from './CinematicBackground'
import usePortfolioAnimations from './usePortfolioAnimations'

const navItems = ['Home', 'About', 'Skills', 'Experience', 'Projects', 'Achievements', 'Certifications', 'Contact']
const currentYear = new Date().getFullYear()
const roles = ['Java Full-Stack Developer', 'Mobile App Developer', 'ReactJS Developer', 'Backend Developer', 'Problem Solver']
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

function subscribeToMotionChanges(callback) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY)
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}

function getReducedMotionPreference() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches
}

const iconMap = {
  code: Code2,
  layout: Briefcase,
  server: Server,
  database: Database,
  tool: Wrench,
  brain: BrainCircuit,
  ai: Bot,
  ml: Brain,
  dl: Cpu,
  data: BarChart3,
}

const skillIconMap = {
  Java: { Icon: SiOpenjdk, color: '#ed8b00' },
  JavaScript: { Icon: SiJavascript, color: '#f7df1e' },
  Python: { Icon: SiPython, color: '#3776ab' },
  'C++': { Icon: SiCplusplus, color: '#00599c' },
  C: { Icon: SiC, color: '#a8b9cc' },
  HTML5: { Icon: SiHtml5, color: '#e34f26' },
  CSS3: { Icon: DiCss3Full, color: '#1572b6' },
  Bootstrap: { Icon: SiBootstrap, color: '#7952b3' },
  ReactJS: { Icon: SiReact, color: '#61dafb' },
  'React Native': { Icon: SiReact, color: '#61dafb' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#06b6d4' },
  'Spring Boot': { Icon: SiSpringboot, color: '#6db33f' },
  'Spring MVC': { Icon: SiSpring, color: '#6db33f' },
  Hibernate: { Icon: SiHibernate, color: '#59666c' },
  'Node.js': { Icon: SiNodedotjs, color: '#339933' },
  'Express.js': { Icon: SiExpress, color: '#aeb6d6' },
  MySQL: { Icon: SiMysql, color: '#4479a1' },
  MongoDB: { Icon: SiMongodb, color: '#47a248' },
  'Scikit-learn': { Icon: SiScikitlearn, color: '#f7931e' },
  TensorFlow: { Icon: SiTensorflow, color: '#ff6f00' },
  Keras: { Icon: SiKeras, color: '#d00000' },
  PyTorch: { Icon: SiPytorch, color: '#ee4c2c' },
  NumPy: { Icon: SiNumpy, color: '#4dabcf' },
  Pandas: { Icon: SiPandas, color: '#b7a3ff' },
  'Jupyter Notebook': { Icon: SiJupyter, color: '#f37626' },
  Git: { Icon: SiGit, color: '#f05032' },
  GitHub: { Icon: SiGithub, color: '#dce3ff' },
  GitLab: { Icon: SiGitlab, color: '#fc6d26' },
  'VS Code': { Icon: VscVscode, color: '#007acc' },
  Eclipse: { Icon: SiEclipseide, color: '#a891dd' },
  Postman: { Icon: SiPostman, color: '#ff6c37' },
  SonarQube: { Icon: SiSonarqubeserver, color: '#4e9bcd' },
  Jira: { Icon: SiJira, color: '#2684ff' },
  Confluence: { Icon: SiConfluence, color: '#2684ff' },
  Linux: { Icon: SiLinux, color: '#fcc624' },
  Maven: { Icon: SiApachemaven, color: '#c71a36' },
  AWS: { Icon: FaAws, color: '#ff9900' },
}

const conceptIconMap = {
  SQL: Database,
  'Responsive Web Design': MonitorSmartphone,
  'REST APIs': Braces,
  'Microservices Architecture': Boxes,
  'Database Design': TableProperties,
  'SQL Queries': SquareTerminal,
  'Artificial Intelligence Fundamentals': BrainCircuit,
  'Generative AI': Sparkles,
  'Large Language Models (LLMs)': Brain,
  'Prompt Engineering': MessageSquareCode,
  'Retrieval-Augmented Generation (RAG) Fundamentals': FileSearch,
  'AI Application Development': Bot,
  'Supervised Learning': Activity,
  'Unsupervised Learning': Network,
  Regression: ChartColumn,
  Classification: Blocks,
  Clustering: Waypoints,
  'Feature Engineering': SlidersHorizontal,
  'Model Evaluation': ChartNoAxesCombined,
  'Artificial Neural Networks (ANN)': Network,
  'Convolutional Neural Networks (CNN)': ScanSearch,
  'Recurrent Neural Networks (RNN)': Workflow,
  'Long Short-Term Memory (LSTM)': Cpu,
  'Computer Vision': ScanSearch,
  Matplotlib: ChartColumn,
  Seaborn: Activity,
  'Agile Methodologies': KanbanSquare,
  'CI/CD': Workflow,
  Sandbox: Boxes,
  'Object-Oriented Programming': Blocks,
  'Data Structures & Algorithms': Binary,
  'Database Management': Database,
}

function Counter({ value, suffix = '' }) {
  const [count, setCount] = useState(0)
  const shouldReduceMotion = useSyncExternalStore(subscribeToMotionChanges, getReducedMotionPreference, () => false)
  useEffect(() => {
    if (shouldReduceMotion) return
    let frame
    let start
    const animate = (time) => {
      if (!start) start = time
      const progress = Math.min((time - start) / 900, 1)
      setCount(Math.floor(progress * value))
      if (progress < 1) frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [value, shouldReduceMotion])
  return <>{shouldReduceMotion ? value : count}{suffix}</>
}

function ScrollIndicators() {
  const progressRef = useRef(null)
  const backToTopRef = useRef(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollableHeight ? (window.scrollY / scrollableHeight) * 100 : 0
      if (progressRef.current) progressRef.current.style.width = `${progress}%`
      backToTopRef.current?.classList.toggle('visible', progress > 12)
    }
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  const scrollToTop = () => {
    const behavior = window.matchMedia(REDUCED_MOTION_QUERY).matches ? 'instant' : 'smooth'
    window.scrollTo({ top: 0, behavior })
  }

  return (
    <>
      <div className="scroll-progress" ref={progressRef} />
      <button className="back-top" ref={backToTopRef} onClick={scrollToTop} aria-label="Back to top"><ArrowUp size={18} /></button>
    </>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')
  const prefersReducedMotion = useSyncExternalStore(subscribeToMotionChanges, getReducedMotionPreference, () => false)
  const [active, setActive] = useState('Home')
  const [roleIndex, setRoleIndex] = useState(0)
  const [selectedProject, setSelectedProject] = useState(null)
  const [formStatus, setFormStatus] = useState({ type: '', message: '' })
  const [sending, setSending] = useState(false)
  const contentRef = useRef(null)
  const backgroundState = useRef({ far: 0, mid: 0, near: 0 })

  usePortfolioAnimations(contentRef, backgroundState)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    if (prefersReducedMotion) return undefined
    const interval = setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 2600)
    return () => clearInterval(interval)
  }, [prefersReducedMotion])

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        navItems.forEach((item) => {
          const section = document.getElementById(item.toLowerCase())
          if (section) {
            const rect = section.getBoundingClientRect()
            if (rect.top <= 140 && rect.bottom >= 140) setActive(item)
          }
        })
      })
    }
    window.addEventListener('scroll', onScroll)
    window.addEventListener('resize', onScroll)
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: prefersReducedMotion ? 'instant' : 'smooth' })
    setMenuOpen(false)
  }

  const submitForm = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    if (!data.name?.trim() || !data.email?.trim() || !data.subject?.trim() || !data.message?.trim()) {
      setFormStatus({ type: 'error', message: 'Please complete all fields.' })
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      setFormStatus({ type: 'error', message: 'Please enter a valid email address.' })
      return
    }
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    if (!serviceId || !templateId || !publicKey) {
      const subject = encodeURIComponent(data.subject)
      const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`)
      window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`
      setFormStatus({ type: 'success', message: 'Opening your email app with the message prepared.' })
      return
    }
    setSending(true)
    setFormStatus({ type: '', message: '' })
    try {
      await emailjs.send(serviceId, templateId, data, { publicKey })
      form.reset()
      setFormStatus({ type: 'success', message: 'Message sent successfully. I will get back to you soon!' })
    } catch {
      setFormStatus({ type: 'error', message: 'Unable to send the message right now. Please email me directly.' })
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <CinematicBackground scrollState={backgroundState} />
      <div className="site-content" ref={contentRef}>
      <ScrollIndicators />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <nav className="navbar" aria-label="Primary navigation">
        <button className="brand" onClick={() => scrollTo('home')} aria-label="Go to home">
          <span>GP</span>
        </button>
        <div id="primary-navigation" className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <button
              key={item}
              className={active === item ? 'active' : ''}
              aria-current={active === item ? 'location' : undefined}
              onClick={() => scrollTo(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="nav-actions">
          <button className="icon-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            className="icon-button menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <main id="main-content">
        <section id="home" className="hero section">
          <div className="hero-copy">
            <p className="eyebrow">Hello, I'm</p>
            <h1>{personal.name}</h1>
            <div className="role-wrap"><span className="role-accent" /><p className="role-text" key={roles[roleIndex]}>{roles[roleIndex]}</p></div>
            <p className="hero-description">
              Full-Stack and Mobile App Developer with 1+ year of experience building responsive web and mobile applications using ReactJS, React Native, Java, Spring Boot, and Node.js. Interested in AI, machine learning, and deep learning.
            </p>
            <div className="hero-actions">
              <button className="button primary" onClick={() => scrollTo('projects')}>View My Projects <ChevronRight size={17} /></button>
              {personal.resume
                ? <a className="button secondary" href={personal.resume} download="Gnana-Prakash-Pragada-Resume.pdf">Download Resume <ExternalLink size={17} /></a>
                : <button className="button secondary" onClick={() => scrollTo('contact')}>Request Resume <Mail size={17} /></button>}
              <button className="button ghost" onClick={() => scrollTo('contact')}>Contact Me</button>
            </div>
            <div className="social-row">
              {[
                { label: 'GitHub', Icon: FaGithub, href: personal.github, external: true },
                { label: 'LinkedIn', Icon: FaLinkedin, href: personal.linkedin, external: true },
                { label: 'Email', Icon: Mail, href: '#contact', external: false },
              ].map(({ label, Icon, href, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  onClick={external ? undefined : (event) => {
                    event.preventDefault()
                    scrollTo('contact')
                  }}
                  aria-label={external ? `Open ${label} profile in a new tab` : 'Scroll to Contact'}
                >
                  <Icon size={19} aria-hidden="true" focusable="false" />
                </a>
              ))}
            </div>
          </div>
          <div className="hero-visual">
            <div className="profile-shell">
              <img
                src="/assets/profile.jpg"
                alt="Portrait of Gnana Prakash Pragada"
                width="768"
                height="961"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
        </section>

        <Section id="about" eyebrow="Get to know me" title="About Me">
          <div className="about-grid">
            <div className="about-copy" data-scroll-reveal>
              <p>Currently at Cognizant Technology Solutions, I build responsive full-stack web and mobile applications with ReactJS, React Native, Java, Spring Boot, and Node.js, backed by MySQL and MongoDB.</p>
              <p>I enjoy solving software problems and building scalable applications. I am also interested in artificial intelligence, machine learning, and deep learning, and continue to learn through hands-on exploration.</p>
            </div>
            <div className="stats-grid">
              {[[ '1+', 'Years Experience' ], [ '600+', 'Problems Solved' ], [ '2+', 'Major Projects' ], [ '5-Star', 'HackerRank Badges' ]].map(([value, label]) => (
                <div className="stat-card" key={label} data-scroll-reveal>
                  <strong>{value.includes('+') ? <><Counter value={parseInt(value)} suffix="+" /></> : value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="skills" eyebrow="What I work with" title="My Technical Expertise">
          <div className="skills-grid">
            {skills.map((skill) => {
              const Icon = iconMap[skill.icon]
              return (
                <article className="skill-card" key={skill.title} data-scroll-reveal>
                  <div className="card-heading"><div className="card-icon"><Icon size={21} /></div><h3>{skill.title}</h3></div>
                  <div className="tag-list skill-tag-list">{skill.items.map((item) => {
                    const technology = skillIconMap[item]
                    const TechnologyIcon = technology?.Icon ?? conceptIconMap[item]
                    return (
                      <span key={item}>
                        {TechnologyIcon && <TechnologyIcon aria-hidden="true" focusable="false" style={technology?.color ? { color: technology.color } : undefined} />}
                        {item}
                      </span>
                    )
                  })}</div>
                </article>
              )
            })}
          </div>
        </Section>

        <Section id="experience" eyebrow="Career journey" title="Professional Experience">
          <div className="timeline">
            {experience.map((job, i) => (
              <article className="timeline-item" key={job.role + i} data-scroll-reveal>
                <div className="timeline-dot"><Briefcase size={16} /></div>
                <div className="timeline-card">
                  <div className="timeline-top">
                    <div><p className="company">{job.company}</p><h3>{job.role}</h3></div>
                    <div className="duration"><span>{job.duration}</span><span>{job.location}</span></div>
                  </div>
                  <ul>{job.points.map((point) => <li key={point}><CheckCircle2 size={15} />{point}</li>)}</ul>
                  <div className="tag-list">{job.stack.map((item) => <span key={item}>{item}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="projects" eyebrow="Selected work" title="Featured Projects">
          <div className="projects-grid">
            {projects.map((project, i) => (
              <article className="project-card" key={project.title} data-scroll-reveal>
                <div className={`project-visual project-${i + 1}`} aria-hidden="true">
                  <div className="project-art">
                    <span className="project-art-icon">{i === 0 ? <BookOpen size={34} /> : <Headphones size={34} />}</span>
                    <span className="project-art-title">{project.title}</span>
                    <span className="project-art-caption">Project overview</span>
                  </div>
                </div>
                <div className="project-body">
                  <p className="project-duration">{project.duration}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  <div className="project-actions">
                    <button className="text-button" onClick={() => setSelectedProject(project)} aria-label={`View details for ${project.title}`}>View Details <ArrowDown size={15} /></button>
                    {project.github && <a className="icon-button" href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub size={17} /></a>}
                    {project.live && <a className="icon-button" href={project.live} target="_blank" rel="noopener noreferrer" aria-label="Live demo"><ExternalLink size={17} /></a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="achievements" eyebrow="Milestones" title="Achievements & Coding Profiles">
          <div className="achievement-grid">
            {achievements.map((item) => (
              <article className="achievement-card" key={item.detail} data-scroll-reveal>
                <div className="achievement-icon"><Award size={24} /></div>
                <strong>{item.title}</strong><h3>{item.detail}</h3><p>{item.label}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="certifications" eyebrow="Continuous learning" title="Certifications">
          <div className="cert-grid">
            {certifications.map(([name, issuer, description]) => (
              <article className="cert-card" key={name} data-scroll-reveal>
                <div className="cert-icon"><Award size={22} /></div>
                <div><p>{issuer}</p><h3>{name}</h3><span>{description}</span></div>
              </article>
            ))}
          </div>
          <div className="education-card" data-scroll-reveal>
            <p className="education-heading">Education</p>
            <div className="education-icon"><GraduationCap size={28} /></div>
            <div><p>2025</p><h3>Bachelor of Technology in Information Technology</h3><span>Aditya College of Engineering and Technology</span><p><MapPin size={14} /> Surampalem, Andhra Pradesh, India</p></div>
          </div>
        </Section>

        <Section id="contact" eyebrow="Start a conversation" title="Let's Build Something Amazing Together!" centered>
          <p className="contact-intro" data-scroll-reveal>Have an exciting opportunity or project in mind? Feel free to connect with me. I'm always interested in discussing technology, software development, and new opportunities.</p>
          <div className="contact-grid">
            <div className="contact-details" data-scroll-reveal>
              <a href={`mailto:${personal.email}`}><Mail size={20} /><div><span>Email</span><strong>{personal.email}</strong></div></a>
              <a href={`tel:${personal.phone.replace(/[^+\d]/g, '')}`}><Phone size={20} /><div><span>Phone</span><strong>{personal.phone}</strong></div></a>
              <div className="contact-detail"><MapPin size={20} /><div><span>Location</span><strong>{personal.location}</strong></div></div>
              <div className="contact-links">
                <a className="button secondary" href={`mailto:${personal.email}`}>Email Me</a>
                {personal.linkedin && <a className="button ghost" href={personal.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
                {personal.github && <a className="button ghost" href={personal.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
              </div>
            </div>
            <form className="contact-form" onSubmit={submitForm} noValidate data-scroll-reveal>
              <div className="form-row"><label>Name<input name="name" autoComplete="name" placeholder="Your name" required /></label><label>Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label></div>
              <label>Subject<input name="subject" placeholder="Project or opportunity" required /></label>
              <label>Message<textarea name="message" rows="5" placeholder="Tell me about your idea..." required /></label>
              {formStatus.message && <p className={`form-status ${formStatus.type}`} role={formStatus.type === 'error' ? 'alert' : 'status'}>{formStatus.message}</p>}
              <button className="button primary" type="submit" disabled={sending}>{sending ? 'Sending...' : 'Send Message'} <ChevronRight size={17} /></button>
            </form>
          </div>
        </Section>
      </main>

      <footer>
        <div className="footer-brand"><strong>{personal.name}</strong><span>{personal.title}</span></div>
        <nav className="footer-nav" aria-label="Footer navigation">{navItems.map((item) => <button key={item} onClick={() => scrollTo(item)}>{item}</button>)}</nav>
        <p>© {currentYear} {personal.name}. All rights reserved.</p>
      </footer>
      {selectedProject && (
          <div className="modal-backdrop" onClick={() => setSelectedProject(null)} onKeyDown={(event) => {
            if (event.key === 'Escape') setSelectedProject(null)
          }}>
            <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" onClick={(event) => event.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close details" autoFocus><X size={20} /></button>
              <p className="project-duration">{selectedProject.duration}</p><h2 id="project-modal-title">{selectedProject.title}</h2><p>{selectedProject.description}</p>
              <h3>Key Features</h3><ul>{selectedProject.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              <h3>Achievements</h3><ul>{selectedProject.achievements.map((item) => <li key={item}>{item}</li>)}</ul>
              <div className="tag-list">{selectedProject.stack.map((item) => <span key={item}>{item}</span>)}</div>
            </div>
          </div>
      )}
      </div>
    </>
  )
}

function Section({ id, eyebrow, title, centered = false, children }) {
  return (
    <section id={id} className={`section content-section ${centered ? 'centered' : ''}`}>
      <header className="section-header" data-scroll-reveal>
        <p>{eyebrow}</p><h2>{title}</h2><span />
      </header>
      {children}
    </section>
  )
}

export default App
