import { useEffect, useRef, useState } from 'react'
import {
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  ArrowUp,
  Eye,
  Download,
  FileText,
  Award,
  Code2,
  GraduationCap,
} from 'lucide-react'
import {
  me,
  education,
  skillHighlights,
  skills,
  projects,
  dataProjects,
  internships,
  certificates,
  leetcodeStats,
  achievements,
} from './data/portfolioData'

const nav = [
  'home',
  'about',
  'skills',
  'projects',
  'internship',
  'certifications',
  'achievements',
  'resume',
  'contact',
]
const ext = { target: '_blank', rel: 'noopener noreferrer' }
const categories = [
  'All Projects',
  'Full Stack',
  'Web Development',
  'AI & Machine Learning',
  'Data Science',
  'Cloud Computing',
]

const Tags = ({ l }) => (
  <ul className="tags">
    {l.map((t) => (
      <li key={t}>{t}</li>
    ))}
  </ul>
)

const Links = ({ p }) =>
  p.repo || p.live ? (
    <div className="row">
      {p.repo && (
        <a className="btn" href={p.repo} {...ext}>
          <Github size={16} aria-hidden="true" />
          {p.live ? 'View GitHub Repository' : 'GitHub Repository'}
        </a>
      )}
      {p.live && (
        <a className="btn solid" href={p.live} {...ext}>
          Live Demo
        </a>
      )}
    </div>
  ) : null

const Section = ({ id, title, className = '', children }) => (
  <section id={id} className={className || undefined}>
    <h2>{title}</h2>
    {children}
  </section>
)

function Modal({ onClose, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close()
      }}
    >
      <div className="modal-head">
        <button
          type="button"
          className="btn icon-btn"
          onClick={() => ref.current?.close()}
          aria-label="Close"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>
      {children}
    </dialog>
  )
}

function Contact() {
  const [status, setStatus] = useState('')

  async function send(e) {
    e.preventDefault()
    const form = e.target
    if (
      [...new FormData(form)].some(
        ([k, v]) => k !== 'bot' && k !== 'form-name' && !String(v).trim()
      )
    ) {
      return setStatus('Please fill in every field.')
    }
    if (import.meta.env.DEV) {
      return setStatus('Not sent. The form works only on the deployed Netlify site.')
    }
    setStatus('Sending…')
    try {
      const r = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString(),
      })
      if (!r.ok) throw new Error('Request failed')
      form.reset()
      setStatus('Message sent. Thank you.')
    } catch {
      setStatus('Your message was not sent. Please email me instead.')
    }
  }

  return (
    <form name="contact" className="glass" onSubmit={send}>
      <input type="hidden" name="form-name" value="contact" />
      <input name="bot" hidden tabIndex="-1" aria-hidden="true" />
      <label>
        Name
        <input name="name" type="text" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Subject
        <input name="subject" type="text" required />
      </label>
      <label>
        Message
        <textarea name="message" rows="5" required />
      </label>
      <button type="submit" className="btn solid">
        Send Message
      </button>
      <p role="status" className="form-status">
        {status}
      </p>
    </form>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [small, setSmall] = useState(false)
  const [filter, setFilter] = useState('All Projects')
  const [pick, setPick] = useState(null)
  const [cert, setCert] = useState(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        }),
      { rootMargin: '-45% 0px -50%' }
    )
    document.querySelectorAll('section[id]').forEach((s) => observer.observe(s))
    const onScroll = () => setSmall(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const shown = projects.filter(
    (p) => filter === 'All Projects' || p.cats.includes(filter)
  )
  const featured = shown.filter((p) => p.label)
  const additional = shown.filter((p) => !p.label)

  const socials = (
    <div className="socials">
      <a href={me.github} {...ext} aria-label="GitHub" className="social-link">
        <Github size={20} aria-hidden="true" />
      </a>
      <a href={me.linkedin} {...ext} aria-label="LinkedIn" className="social-link">
        <Linkedin size={20} aria-hidden="true" />
      </a>
    </div>
  )

  return (
    <>
      <header className={small ? 'small' : ''}>
        <a className="logo" href="#home" aria-label="Mahalakshmi D Home">
          MD
        </a>
        <button
          type="button"
          className="burger"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
          aria-expanded={open}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav className={open ? 'open' : ''} aria-label="Primary navigation">
          {nav.map((n) => (
            <a
              key={n}
              href={'#' + n}
              className={active === n ? 'on' : ''}
              onClick={() => setOpen(false)}
            >
              {n}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-copy">
            <p className="mono">Hi, I&apos;m {me.name}</p>
            <h1>Building Ideas Into Intelligent Digital Experiences.</h1>
            <p className="hero-subtitle">{me.tagline}</p>
            <p>
              B.Tech Artificial Intelligence and Data Science student at{' '}
              {me.college}, building practical solutions across data analytics,
              machine learning, full-stack web development, and cloud tools.
            </p>
            <div className="row hero-actions">
              <a className="btn solid" href="#projects">
                Explore My Projects
              </a>
              <a className="btn btn-icon" href={me.resume} {...ext}>
                <Eye size={16} aria-hidden="true" />
                View My Resume
              </a>
              <a className="btn" href="#contact">
                Contact Me
              </a>
            </div>
            <div className="row hero-meta">{socials}</div>
          </div>

          <div className="orbit">
            <div className="ring" aria-hidden="true">
              <i />
              <i />
            </div>
            <div className="photo">
              <img
                src={me.photo}
                alt={me.photoAlt}
                width="320"
                height="320"
                loading="eager"
                decoding="async"
              />
            </div>
            {['Python', 'Data', 'AI'].map((t, i) => (
              <span key={t} className={'chip c' + i} aria-hidden="true">
                {t}
              </span>
            ))}
          </div>
        </section>

        <Section id="about" title="About Me">
          <div className="about-grid">
            <figure className="about-photo">
              <div className="about-photo-frame">
                <img
                  src={me.photo}
                  alt={me.photoAlt}
                  width="360"
                  height="450"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>
                <strong>{me.name}</strong>
                <span>{me.college}</span>
              </figcaption>
            </figure>

            <div className="about-body">
              <p className="lead">
                I&apos;m pursuing a B.Tech in Artificial Intelligence and Data
                Science at Prathyusha Engineering College, Tiruvallur, with a
                strong focus on Data Analytics, Machine Learning, and Full Stack
                Development.
              </p>
              <p>
                Through internships in data analytics, data science, and web
                development, I have gained hands-on experience with data
                cleaning, exploratory data analysis, geospatial and web traffic
                analytics, predictive modeling, and building responsive web
                applications.
              </p>
              <p>
                My projects span offline-first Progressive Web Apps, computer
                vision, multimodal deep learning, full-stack MERN applications,
                and containerized cloud tools. I value clear problem-solving,
                practical implementation, and continuous learning.
              </p>

              <div className="edu-block">
                <h3 className="subhead">
                  <GraduationCap size={18} aria-hidden="true" />
                  Education
                </h3>
                <ol className="line">
                  {education.map((ed) => (
                    <li key={ed.degree}>
                      <strong>{ed.degree}</strong>
                      <p className="edu-meta">
                        {ed.institution}
                        {ed.period ? ` · ${ed.period}` : ''}
                        {ed.detail ? ` · ${ed.detail}` : ''}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Section>

        <Section id="skills" title="Technical Skills">
          <p className="strip">
            {skillHighlights.map((x) => (
              <span key={x}>{x}</span>
            ))}
          </p>
          <div className="bento">
            {Object.entries(skills).map(([k, v]) => (
              <div className="glass" key={k}>
                <h3>{k}</h3>
                <Tags l={v.split(', ')} />
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects that turn ideas into reality">
          <div className="row" role="group" aria-label="Filter projects by category">
            {categories.map((f) => (
              <button
                key={f}
                type="button"
                className={'btn' + (filter === f ? ' solid' : '')}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          {featured.map((p) => {
            const n = projects.indexOf(p) + 1
            return (
              <article
                key={p.title}
                className={'feature' + (n === 4 ? ' major' : '')}
              >
                <div className="art">
                  {p.shot ? (
                    <img
                      src={p.shot}
                      alt={p.title + ' screenshot'}
                      loading="lazy"
                    />
                  ) : (
                    <b>0{n}</b>
                  )}
                </div>
                <div>
                  <p className="mono">{p.label}</p>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <Tags l={p.tech} />
                  <Links p={p} />
                  <button
                    type="button"
                    className="more"
                    onClick={() => setPick(p)}
                  >
                    Project details
                  </button>
                </div>
              </article>
            )
          })}

          {additional.length > 0 && (
            <>
              <h3 className="subhead section-sub">
                More explorations &amp; resume projects
              </h3>
              <div className="bento projects-grid">
                {additional.map((p) => (
                  <article className="glass project-card" key={p.title}>
                    <div className="project-card-body">
                      <h3>{p.title}</h3>
                      <p>{p.desc}</p>
                      <Tags l={p.tech} />
                    </div>
                    <div className="project-card-footer">
                      <Links p={p} />
                      <button
                        type="button"
                        className="more"
                        onClick={() => setPick(p)}
                      >
                        Project details
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}

          {dataProjects.length > 0 &&
            ['All Projects', 'Data Science'].includes(filter) && (
              <div className="data-ml-strip">
                <p className="mono">CodSoft Data Science ML Tasks</p>
                <Tags l={dataProjects} />
              </div>
            )}
        </Section>

        <Section id="internship" title="Internships & Experience">
          <ol className="line timeline-cards">
            {internships.map((item) => (
              <li key={item.org}>
                <p className="mono">{item.period}</p>
                <h3>{item.org}</h3>
                <strong>{item.role}</strong>
                <p>{item.summary}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="certifications" title="Certifications & Professional Learning">
          <p className="section-intro">
            Courses, credentials, and continuous learning completed through the
            following organizations and platforms:
          </p>
          <ul className="cert-grid">
            {certificates.map((c) => (
              <li key={c.title}>
                {c.image ? (
                  <button
                    type="button"
                    className="glass cert"
                    onClick={() => setCert(c)}
                  >
                    <img src={c.image} alt={c.title} loading="lazy" />
                    <span>{c.title}</span>
                  </button>
                ) : (
                  <div className="glass cert-badge">
                    <Award size={18} className="accent-icon" aria-hidden="true" />
                    <span>{c.title}</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="achievements" title="Achievements">
          <div className="glass lc-panel" aria-label="LeetCode Statistics">
            <div className="lc-header">
              <div className="lc-total-block">
                <p className="mono lc-eyebrow">
                  <Code2 size={16} aria-hidden="true" />
                  LeetCode Statistics
                </p>
                <div className="lc-total-row">
                  <span className="lc-total-num">{leetcodeStats.totalSolved}</span>
                  <div className="lc-total-meta">
                    <span className="lc-total-label">Total Problems Solved</span>
                    <span className="lc-rank-badge">{leetcodeStats.ranking}</span>
                  </div>
                </div>
              </div>

              <div className="lc-sub-stats">
                <div className="lc-sub-card">
                  <span className="lc-sub-value">
                    {leetcodeStats.totalSubmissions}
                  </span>
                  <span className="lc-sub-label">Total Submissions</span>
                </div>
                <div className="lc-sub-card">
                  <span className="lc-sub-value lc-accent">
                    {leetcodeStats.acceptanceRate}
                  </span>
                  <span className="lc-sub-label">Acceptance Rate</span>
                </div>
              </div>
            </div>

            <div className="lc-diff-grid">
              {leetcodeStats.difficulty.map((d) => {
                const pct = Math.round(
                  (d.count / leetcodeStats.totalSolved) * 100
                )
                return (
                  <div className={'lc-diff-card ' + d.key} key={d.label}>
                    <div className="lc-diff-top">
                      <span className="lc-diff-label">{d.label}</span>
                      <span className="lc-diff-count">{d.count}</span>
                    </div>
                    <div
                      className="lc-bar"
                      role="progressbar"
                      aria-label={`${d.label}: ${d.count} of ${leetcodeStats.totalSolved} problems solved`}
                      aria-valuenow={d.count}
                      aria-valuemin={0}
                      aria-valuemax={leetcodeStats.totalSolved}
                    >
                      <span style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="lc-langs">
              <p className="mono lc-langs-title">Languages Practiced</p>
              <ul className="lc-lang-grid">
                {leetcodeStats.languages.map((lang) => (
                  <li className="lc-lang-card" key={lang.name}>
                    <strong>{lang.name}</strong>
                    <span>{lang.solved} problems solved</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="ach-grid">
            {achievements.map((a) => (
              <article className="glass ach-card" key={a.title}>
                <Award size={20} className="accent-icon" aria-hidden="true" />
                <div>
                  <h3>{a.title}</h3>
                  <p>{a.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="resume" title="MY JOURNEY, ON PAPER.">
          <div className="glass resume-card">
            <div className="resume-info">
              <div className="resume-icon" aria-hidden="true">
                <FileText size={28} />
              </div>
              <div>
                <p className="lead resume-lead">
                  Explore my educational background, technical skills, internship
                  experience, projects, certifications and professional
                  achievements through my resume.
                </p>
                <p className="mono resume-file">{me.resumeFilename}</p>
              </div>
            </div>
            <div className="row resume-actions">
              <a className="btn solid btn-icon" href={me.resume} {...ext}>
                <Eye size={16} aria-hidden="true" />
                VIEW RESUME
              </a>
              <a
                className="btn btn-icon"
                href={me.resume}
                download={me.resumeFilename}
              >
                <Download size={16} aria-hidden="true" />
                DOWNLOAD RESUME
              </a>
            </div>
          </div>
        </Section>

        <Section id="contact" title="Let's build something meaningful.">
          <div className="split">
            <div>
              <p>
                I&apos;m always interested in learning, collaborating, and
                exploring new opportunities in Data Analytics, Data Science,
                Artificial Intelligence, and Full Stack Development. Feel free to
                connect with me.
              </p>
              <p className="contact-links">
                <a href="tel:+916383339705">{me.phone}</a>
                <br />
                <a href={'mailto:' + me.email}>{me.email}</a>
                <br />
                <a href={me.github} {...ext}>
                  {me.github}
                </a>
                <br />
                <a href={me.linkedin} {...ext}>
                  LinkedIn profile
                </a>
              </p>
            </div>
            <Contact />
          </div>
        </Section>
      </main>

      <footer>
        <b className="logo">MD</b>
        <p>
          Designed with curiosity and built with creativity by {me.name}. ©{' '}
          {new Date().getFullYear()}
        </p>
        <div className="row">
          {socials}
          <a
            href={'mailto:' + me.email}
            aria-label="Email"
            className="social-link"
          >
            <Mail size={20} aria-hidden="true" />
          </a>
          <a href="#home" aria-label="Back to top" className="social-link">
            <ArrowUp size={20} aria-hidden="true" />
          </a>
        </div>
      </footer>

      {pick && (
        <Modal onClose={() => setPick(null)}>
          <h3>{pick.title}</h3>
          <p>{pick.desc}</p>
          <Tags l={pick.tech} />
          <Links p={pick} />
        </Modal>
      )}
      {cert && (
        <Modal onClose={() => setCert(null)}>
          <img src={cert.image} alt={cert.title} />
        </Modal>
      )}
    </>
  )
}
