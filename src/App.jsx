import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import emailjs from '@emailjs/browser'
import {
  ArrowDown, ArrowUp, Award, BrainCircuit, Briefcase, CheckCircle2,
  ChevronRight, Code2, Database, Download, ExternalLink,
  GraduationCap, Mail, MapPin, Menu, Moon, Phone, Server,
  Sun, X, Wrench,
} from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { Helmet } from 'react-helmet-async'
import { personal, skills, experience, projects, achievements, certifications } from './data/portfolioData'

const navItems = ['Home', 'About', 'Skills', 'Experience', 'Projects', 'Achievements', 'Certifications', 'Contact']
const currentYear = new Date().getFullYear()

const iconMap = {
  code: Code2,
  layout: Briefcase,
  server: Server,
  database: Database,
  tool: Wrench,
  brain: BrainCircuit,
}

function Counter({ value, suffix = '' }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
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
  }, [value])
  return <>{count}{suffix}</>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')
  const [active, setActive] = useState('Home')
  const [progress, setProgress] = useState(0)
  const [roleIndex, setRoleIndex] = useState(0)
  const [selectedProject, setSelectedProject] = useState(null)
  const [formStatus, setFormStatus] = useState({ type: '', message: '' })
  const [sending, setSending] = useState(false)

  const roles = ['Java Full Stack Developer', 'ReactJS Developer', 'Backend Developer', 'Software Engineer', 'Problem Solver']

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const interval = setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 2600)
    return () => clearInterval(interval)
  }, [roles.length])

  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight
      setProgress(height ? (window.scrollY / height) * 100 : 0)
      navItems.forEach((item) => {
        const section = document.getElementById(item.toLowerCase())
        if (section) {
          const rect = section.getBoundingClientRect()
          if (rect.top <= 140 && rect.bottom >= 140) setActive(item)
        }
      })
    }
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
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
      setFormStatus({ type: 'error', message: 'Email service is not configured yet. Please use Email Me or LinkedIn.' })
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
      <Helmet>
        <title>Gnana Prakash Pragada | Java Full Stack Developer</title>
        <meta name="description" content="Portfolio of Gnana Prakash Pragada, Java Full Stack Developer specializing in Java, Spring Boot, ReactJS and AWS." />
        <meta name="theme-color" content="#070914" />
      </Helmet>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <nav className="navbar">
        <button className="brand" onClick={() => scrollTo('home')} aria-label="Go to home">
          <span>GP</span>
        </button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <button key={item} className={active === item ? 'active' : ''} onClick={() => scrollTo(item)}>
              {item}
            </button>
          ))}
        </div>
        <div className="nav-actions">
          <button className="icon-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="icon-button menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <main>
        <section id="home" className="hero section">
          <div className="orb orb-one" /><div className="orb orb-two" />
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="eyebrow">Hello, I'm</p>
            <h1>{personal.name}</h1>
            <div className="role-wrap"><span className="role-accent" /> <AnimatePresence mode="wait">
              <motion.p key={roles[roleIndex]} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
                {roles[roleIndex]}
              </motion.p>
            </AnimatePresence></div>
            <p className="hero-description">
              Java Full Stack Developer with 1+ year of experience building scalable and responsive applications using ReactJS, Java, Spring Boot, and modern web technologies.
            </p>
            <div className="hero-actions">
              <button className="button primary" onClick={() => scrollTo('projects')}>View My Projects <ChevronRight size={17} /></button>
              <a className="button secondary" href={personal.resume} download="Gnana-Prakash-Pragada-Resume.pdf">Download Resume <Download size={17} /></a>
              <button className="button ghost" onClick={() => scrollTo('contact')}>Contact Me</button>
            </div>
            <div className="social-row">
              {[
                ['GitHub', FaGithub, personal.github],
                ['LinkedIn', FaLinkedin, personal.linkedin],
                ['Email', Mail, `mailto:${personal.email}`],
              ].map(([label, Icon, link]) => (
                <a key={label} href={link || '#contact'} onClick={link ? undefined : () => scrollTo('contact')} aria-label={label}><Icon size={19} /></a>
              ))}
            </div>
          </motion.div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
            <div className="profile-shell">
              <div className="profile-ring" />
              <img src="/assets/profile.svg" alt="Gnana Prakash Pragada profile placeholder" />
              <span className="tech-badge java">Java</span>
              <span className="tech-badge react">React</span>
              <span className="tech-badge spring">Spring</span>
              <span className="tech-badge mysql">MySQL</span>
            </div>
          </motion.div>
        </section>

        <Section id="about" eyebrow="Get to know me" title="About Me">
          <div className="about-grid">
            <motion.div className="about-copy" whileInView={{ opacity: [0, 1], y: [20, 0] }} viewport={{ once: true }}>
              <p>I am a passionate Java Full Stack Developer currently working at Cognizant Technology Solutions. I specialize in developing responsive frontend interfaces and scalable backend services using ReactJS, Java, Spring Boot, and microservices architecture.</p>
              <p>I enjoy solving challenging technical problems, optimizing application performance, writing clean and maintainable code, and continuously exploring new technologies.</p>
            </motion.div>
            <div className="stats-grid">
              {[['1+', 'Years Experience'], ['600+', 'Problems Solved'], ['2+', 'Major Projects'], ['5-Star', 'HackerRank Badges']].map(([value, label], i) => (
                <motion.div className="stat-card" key={label} whileInView={{ opacity: [0, 1], y: [18, 0] }} transition={{ delay: i * 0.08 }} viewport={{ once: true }}>
                  <strong>{value.includes('+') ? <><Counter value={parseInt(value)} suffix="+" /></> : value}</strong>
                  <span>{label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="skills" eyebrow="What I work with" title="My Technical Expertise">
          <div className="skills-grid">
            {skills.map((skill, i) => {
              const Icon = iconMap[skill.icon]
              return (
                <motion.article className="skill-card" key={skill.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} viewport={{ once: true }}>
                  <div className="card-heading"><div className="card-icon"><Icon size={21} /></div><h3>{skill.title}</h3></div>
                  <div className="tag-list">{skill.items.map((item) => <span key={item}>{item}</span>)}</div>
                </motion.article>
              )
            })}
          </div>
        </Section>

        <Section id="experience" eyebrow="Career journey" title="Professional Experience">
          <div className="timeline">
            {experience.map((job, i) => (
              <motion.article className="timeline-item" key={job.role + i} initial={{ opacity: 0, x: i % 2 ? 25 : -25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <div className="timeline-dot"><Briefcase size={16} /></div>
                <div className="timeline-card">
                  <div className="timeline-top">
                    <div><p className="company">{job.company}</p><h3>{job.role}</h3></div>
                    <div className="duration"><span>{job.duration}</span><span>{job.location}</span></div>
                  </div>
                  <ul>{job.points.map((point) => <li key={point}><CheckCircle2 size={15} />{point}</li>)}</ul>
                  <div className="tag-list">{job.stack.map((item) => <span key={item}>{item}</span>)}</div>
                </div>
              </motion.article>
            ))}
          </div>
        </Section>

        <Section id="projects" eyebrow="Selected work" title="Featured Projects">
          <div className="projects-grid">
            {projects.map((project, i) => (
              <motion.article className="project-card" key={project.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.12 }} viewport={{ once: true }}>
                <div className={`project-visual project-${i + 1}`}>
                  <div className="browser-bar"><i /><i /><i /></div>
                  <div className="project-ui">
                    {i === 0 ? <><div className="mini-sidebar" /><div className="mini-content"><b>Library Console</b><div className="mini-grid"><span /><span /><span /></div></div></> :
                      <><div className="pod-cover" /><div className="pod-lines"><b>PodStream</b><span /><span /></div></>}
                  </div>
                </div>
                <div className="project-body">
                  <p className="project-duration">{project.duration}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  <div className="project-actions">
                    <button className="text-button" onClick={() => setSelectedProject(project)}>View Details <ArrowDown size={15} /></button>
                    {project.github && <a className="icon-button" href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub size={17} /></a>}
                    {project.live && <a className="icon-button" href={project.live} target="_blank" rel="noreferrer" aria-label="Live demo"><ExternalLink size={17} /></a>}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </Section>

        <Section id="achievements" eyebrow="Milestones" title="Achievements & Coding Profiles">
          <div className="achievement-grid">
            {achievements.map((item, i) => (
              <motion.article className="achievement-card" key={item.detail} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.06 }} viewport={{ once: true }}>
                <div className="achievement-icon"><Award size={24} /></div>
                <strong>{item.title}</strong><h3>{item.detail}</h3><p>{item.label}</p>
              </motion.article>
            ))}
          </div>
        </Section>

        <Section id="certifications" eyebrow="Continuous learning" title="Certifications">
          <div className="cert-grid">
            {certifications.map(([name, issuer, description], i) => (
              <motion.article className="cert-card" key={name} whileInView={{ opacity: [0, 1], y: [15, 0] }} transition={{ delay: i * 0.05 }} viewport={{ once: true }}>
                <div className="cert-icon"><Award size={22} /></div>
                <div><p>{issuer}</p><h3>{name}</h3><span>{description}</span></div>
              </motion.article>
            ))}
          </div>
          <div className="education-card">
            <div className="education-icon"><GraduationCap size={28} /></div>
            <div><p>2025</p><h3>Bachelor of Technology in Information Technology</h3><span>Aditya College of Engineering and Technology</span><p><MapPin size={14} /> Surampalem, Andhra Pradesh, India</p></div>
          </div>
        </Section>

        <Section id="contact" eyebrow="Start a conversation" title="Let's Build Something Amazing Together!" centered>
          <p className="contact-intro">Have an exciting opportunity or project in mind? Feel free to connect with me. I'm always interested in discussing technology, software development, and new opportunities.</p>
          <div className="contact-grid">
            <div className="contact-details">
              <a href={`mailto:${personal.email}`}><Mail size={20} /><div><span>Email</span><strong>{personal.email}</strong></div></a>
              <a href={`tel:${personal.phone.replace(/[^+\d]/g, '')}`}><Phone size={20} /><div><span>Phone</span><strong>{personal.phone}</strong></div></a>
              <div className="contact-detail"><MapPin size={20} /><div><span>Location</span><strong>{personal.location}</strong></div></div>
              <div className="contact-links">
                <a className="button secondary" href={`mailto:${personal.email}`}>Email Me</a>
                {personal.linkedin && <a className="button ghost" href={personal.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
                {personal.github && <a className="button ghost" href={personal.github} target="_blank" rel="noreferrer">GitHub</a>}
              </div>
            </div>
            <form className="contact-form" onSubmit={submitForm} noValidate>
              <div className="form-row"><label>Name<input name="name" placeholder="Your name" /></label><label>Email<input name="email" type="email" placeholder="you@example.com" /></label></div>
              <label>Subject<input name="subject" placeholder="Project or opportunity" /></label>
              <label>Message<textarea name="message" rows="5" placeholder="Tell me about your idea..." /></label>
              {formStatus.message && <p className={`form-status ${formStatus.type}`}>{formStatus.message}</p>}
              <button className="button primary" type="submit" disabled={sending}>{sending ? 'Sending...' : 'Send Message'} <ChevronRight size={17} /></button>
            </form>
          </div>
        </Section>
      </main>

      <footer>
        <div className="footer-brand"><strong>{personal.name}</strong><span>{personal.title}</span></div>
        <div className="footer-nav">{navItems.slice(0, 6).map((item) => <button key={item} onClick={() => scrollTo(item)}>{item}</button>)}</div>
        <p>© {currentYear} {personal.name}. All rights reserved.</p>
      </footer>
      <button className={`back-top ${progress > 12 ? 'visible' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUp size={18} /></button>

      <AnimatePresence>
        {selectedProject && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedProject(null)}>
            <motion.div className="project-modal" initial={{ opacity: 0, y: 20, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }} onClick={(event) => event.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close details"><X size={20} /></button>
              <p className="project-duration">{selectedProject.duration}</p><h2>{selectedProject.title}</h2><p>{selectedProject.description}</p>
              <h3>Key Features</h3><ul>{selectedProject.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              <h3>Achievements</h3><ul>{selectedProject.achievements.map((item) => <li key={item}>{item}</li>)}</ul>
              <div className="tag-list">{selectedProject.stack.map((item) => <span key={item}>{item}</span>)}</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function Section({ id, eyebrow, title, centered = false, children }) {
  return (
    <section id={id} className={`section content-section ${centered ? 'centered' : ''}`}>
      <motion.header className="section-header" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <p>{eyebrow}</p><h2>{title}</h2><span />
      </motion.header>
      {children}
    </section>
  )
}

export default App
