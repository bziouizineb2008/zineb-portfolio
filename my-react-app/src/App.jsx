import { useState } from 'react'
import './App.css'

const projects = [
  {
    name: 'Aurora Commerce',
    year: '2024',
    category: 'CAPSTONE · E-COMMERCE',
    image:
      'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1200&q=85',
    alt: 'A considered, minimal online shopping experience',
    description:
      'A scalable e-commerce storefront built with ReactJS and Redux Toolkit. I led a three-person team from architecture to launch, shaping the product catalogue, cart flow and shared component system.',
    tags: ['React', 'Redux Toolkit', 'Accessibility'],
    outcomes: ['95+ LIGHTHOUSE', '20% FASTER LOADS', 'TEAM LEAD'],
  },
  {
    name: 'Small Business SPA Suite',
    year: '2023 — 2024',
    category: 'CLIENT WORK · 5 LAUNCHES',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
    alt: 'Analytics dashboard for a small business web application',
    description:
      'Five fully responsive single-page applications for local businesses, each shipped with React Hooks, code-split bundles and a reusable layout system. All five launched with 95+ Lighthouse accessibility scores.',
    tags: ['React Hooks', 'Vite', 'Responsive'],
    outcomes: ['5 PRODUCTS SHIPPED', '+20% ENGAGEMENT', '95+ A11Y'],
  },
  {
    name: 'Rendering Performance Rescue',
    year: '2023',
    category: 'INNOVATECH · PERFORMANCE',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85',
    alt: 'Developer workspace showing a laptop and code',
    description:
      'Re-engineered three mission-critical features with React Hooks and targeted memoisation, cutting unnecessary re-renders by 15% and lifting Lighthouse scores from 82 to 94 without changing the visual design.',
    tags: ['Memoisation', 'Profiling', 'React Hooks'],
    outcomes: ['82 → 94 LIGHTHOUSE', '−15% RE-RENDERS', '3 FEATURES'],
  },
  {
    name: 'Figma-to-Code Component System',
    year: '2023',
    category: 'INNOVATECH · DESIGN SYSTEM',
    image:
      'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=85',
    alt: 'A colorful, carefully arranged visual design system',
    description:
      'Translated 10+ complex Figma wireframes into 25+ pixel-perfect, reusable React components, speeding up UI delivery by 20% and raising design-to-code precision by 30% across the team.',
    tags: ['Design system', 'Figma', 'Components'],
    outcomes: ['25+ COMPONENTS', '+20% UI VELOCITY', '10+ WIREFRAMES'],
  },
]

const skillGroups = [
  { icon: '</>', name: 'Languages', items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Sass'] },
  { icon: '✿', name: 'Frameworks', items: ['ReactJS', 'Next.js', 'Redux Toolkit', 'React Hooks', 'Tailwind CSS', 'Bootstrap'] },
  { icon: '▦', name: 'Architecture', items: ['Single Page Apps', 'Progressive Web Apps', 'Responsive design', 'Component-based architecture', 'State management'] },
  { icon: '⌘', name: 'Engineering tools', items: ['Git', 'GitHub', 'Webpack', 'Vite', 'GitHub Actions', 'REST APIs', 'GraphQL', 'CI/CD'] },
  { icon: '♧', name: 'Quality engineering', items: ['Jest', 'React Testing Library', 'Accessibility testing', 'WCAG 2.1', 'Cross-browser testing', 'Lighthouse'] },
  { icon: '⟳', name: 'Methodologies', items: ['Agile', 'Scrum', 'Performance optimisation', 'SEO best practices', 'Continuous integration'] },
]

const experiences = [
  {
    dates: 'OCT 2023 — JAN 2024',
    role: 'Junior Web Developer',
    company: 'Small Business Projects',
    location: 'Salé, Morocco',
    tags: ['ReactJS', 'Context API', 'CI/CD', 'WCAG 2.1'],
    achievements: [
      'Engineered and launched 5 high-performance, fully responsive single-page applications with ReactJS and React Hooks, boosting client engagement by 20% and reaching 95+ Lighthouse accessibility scores.',
      'Integrated RESTful APIs and GraphQL, applying strategic code-splitting with Webpack and Vite to cut page load time by 18% and Time to Interactive by 25%.',
      'Built a scalable, reusable component architecture with React Context API, accelerating feature delivery by 30% and removing 25% code duplication across 3+ enterprise clients.',
      'Shipped zero-downtime deployments with automated CI/CD on GitHub Actions, enforcing WCAG 2.1 compliance and SEO best practices inside an Agile Scrum team.',
    ],
  },
  {
    dates: 'JUN 2023 — SEP 2023',
    role: 'Front-End Developer Intern',
    company: 'InnovaTech Solutions',
    location: 'Rabat, Morocco',
    tags: ['Redux Toolkit', 'Jest', 'Figma', 'Agile'],
    achievements: [
      'Optimised rendering for 3 mission-critical features using React Hooks and advanced memoisation, lifting Lighthouse from 82 to 94 and reducing unnecessary re-renders by 15%.',
      'Turned 10+ complex Figma wireframes into 25+ pixel-perfect reusable ReactJS components, accelerating UI development by 20%.',
      'Migrated 2 core modules from Context API to Redux Toolkit, reaching 90%+ test coverage with Jest and React Testing Library and eliminating 40% of state-related bugs.',
      'Increased team velocity by 15% and delivered 3 major features ahead of schedule by leading Agile sprints and streamlining CI/CD workflows.',
    ],
  },
]

const tools = [
  'JavaScript ES6+', 'Redux Toolkit', 'React Hooks', 'Context API', 'Tailwind CSS',
  'Sass', 'GraphQL', 'REST APIs', 'Vite', 'Webpack', 'Jest',
]

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>
}

function SectionLabel({ children }) {
  return <p className="section-label"><span />{children}</p>
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [
    ['Work', '#work'],
    ['About', '#about'],
    ['Experience', '#experience'],
    ['Education', '#education'],
    ['Contact', '#contact'],
  ]

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Zineb Bzioui home">
        <span className="brand-mark">ZB</span>
        <span>Zineb Bzioui</span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
      </button>
      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        {links.map(([label, href]) => (
          <a href={href} key={label} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
      </nav>
      <a className="header-cta" href="#contact-form">
        <span aria-hidden="true">✉</span> Let’s talk
      </a>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero page-wrap" id="home">
      <div className="hero-copy">
        <a className="availability" href="#contact-form" aria-label="Available for work in Salé, Morocco. Send a message">
          <span /> Available for work <i>·</i> Salé, Morocco
        </a>
        <h1>Zineb Bzioui</h1>
        <p className="hero-title">Front-end developer building fast, accessible React experiences.</p>
        <p className="hero-description">
          I build fast, accessible single-page applications with React, Next.js and TypeScript.
          My work pairs a sharp eye for interface detail with measurable engineering outcomes —
          faster loads, higher Lighthouse scores, and interfaces that work for everyone.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">View selected work</a>
          <a className="button button-outline" href="#contact-form"><span aria-hidden="true">✉</span> Send me a message</a>
        </div>
        <div className="hero-stats" aria-label="Selected results">
          <div><strong>94</strong><span>Best Lighthouse score</span></div>
          <div><strong>18%</strong><span>Faster page loads</span></div>
          <div><strong>20%</strong><span>Lift in engagement</span></div>
        </div>
      </div>
      <div className="hero-art" aria-label="Front-end development illustration">
        <div className="art-backdrop" />
        <div className="art-window">
          <div className="window-bar"><span /><span /><span /><small>zineb.dev · selected work</small></div>
          <div className="window-content">
            <div className="code-lines" aria-hidden="true">
              <span><b>01</b> <i>const</i> <em>craft</em> = {'{'}</span>
              <span><b>02</b> &nbsp;detail: <q>thoughtful</q>,</span>
              <span><b>03</b> &nbsp;speed: <q>measured</q>,</span>
              <span><b>04</b> &nbsp;access: <q>for all</q></span>
              <span><b>05</b> {'}'}</span>
              <span className="code-gap"><b>06</b></span>
              <span><b>07</b> <i>build</i>(<em>something good</em>)</span>
            </div>
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-sun" />
            <div className="art-plant"><span /><span /><span /><span /><i /></div>
            <div className="art-desk" />
            <div className="art-laptop"><div><span>W.</span><small>made with care</small></div></div>
          </div>
        </div>
        <div className="score-float"><span className="score-icon">◉</span><span><b>Lighthouse 94</b><small>PERF AUDIT</small></span></div>
        <div className="availability-float"><span /> Open to opportunities</div>
      </div>
    </section>
  )
}

function Ticker() {
  return (
    <div className="ticker" aria-label="Technologies">
      <div className="ticker-track">
        {[...tools, ...tools].map((tool, index) => (
          <span key={`${tool}-${index}`}>{tool}<i>•</i></span>
        ))}
      </div>
    </div>
  )
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-image">
        <img src={project.image} alt={project.alt} loading="lazy" />
        <span className="image-label">{project.category}</span>
      </div>
      <div className="project-content">
        <div className="project-heading"><h3>{project.name}</h3><span>{project.year}</span></div>
        <p>{project.description}</p>
        <div className="tag-list">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
        <div className="project-outcomes">{project.outcomes.map((item) => <span key={item}>• &nbsp;{item}</span>)}</div>
      </div>
    </article>
  )
}

function Work() {
  return (
    <section className="work-section" id="work">
      <div className="page-wrap">
        <SectionLabel>Selected work</SectionLabel>
        <div className="section-heading-row">
          <div>
            <h2>Products, systems and performance work.</h2>
            <p className="section-intro">A short selection of the projects behind the numbers on my resume — from a full e-commerce build to the unglamorous optimisation work that makes an interface feel instant.</p>
          </div>
          <a className="button button-outline" href="#contact-form">Request a walkthrough <ArrowIcon /></a>
        </div>
        <div className="project-grid">{projects.map((project) => <ProjectCard project={project} key={project.name} />)}</div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="about-section" id="about">
      <div className="page-wrap about-grid">
        <div className="about-copy">
          <SectionLabel>About</SectionLabel>
          <h2>Engineering interfaces that feel effortless.</h2>
          <p>Front-end developer with 1+ year of hands-on experience architecting scalable, accessible and SEO-optimised single-page applications. I work daily with ReactJS, Next.js, JavaScript (ES6+) and TypeScript, and I am happiest inside a component-driven architecture.</p>
          <p>I have delivered measurable business impact: Lighthouse scores raised from 82 to 94, page load time cut by 18%, Time to Interactive reduced by 25%, and client engagement lifted by 20%. I care about REST and GraphQL integrations, CI/CD automation, WCAG 2.1 compliance and 90%+ test coverage with Jest and React Testing Library.</p>
          <div className="work-note"><span>How I work</span><p>Measure first, then refactor. I profile before optimising, write tests around the risky parts, and keep components small enough that the next developer can move fast without asking questions.</p></div>
        </div>
        <div className="skills">
          <p className="skills-kicker">Technical skills</p>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-card" key={group.name}>
                <h3><span className="skill-icon">{group.icon}</span>{group.name}</h3>
                <div className="tag-list">{group.items.map((item) => <span className="tag tag-light" key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="page-wrap">
        <SectionLabel>Experience</SectionLabel>
        <h2>Where the measurable work happened.</h2>
        <div className="experience-list">
          {experiences.map((experience) => (
            <article className="experience-card" key={experience.role}>
              <div className="experience-meta">
                <span className="date-label">{experience.dates}</span>
                <h3>{experience.role}</h3>
                <p>{experience.company}</p>
                <span className="location">◎ &nbsp;{experience.location}</span>
                <div className="tag-list">{experience.tags.map((tag) => <span className="tag tag-green" key={tag}>{tag}</span>)}</div>
              </div>
              <ul>{experience.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Outcomes() {
  const stats = [
    ['94', 'LIGHTHOUSE SCORE', 'A sharper, more accessible experience.'],
    ['18%', 'FASTER LOADS', 'Less waiting, more doing.'],
    ['20%', 'ENGAGEMENT LIFT', 'Interfaces users want to come back to.'],
  ]
  return (
    <section className="outcomes-section">
      <div className="page-wrap outcomes-layout">
        <h2>Design is only half the job. Here is what changed in the numbers.</h2>
        <a className="button button-light" href="#work">Explore the work <ArrowIcon /></a>
        <div className="outcomes-kicker">Measured outcomes</div>
        <div className="outcomes-grid">
          {stats.map(([value, label, detail]) => (
            <article className="outcome" key={label}><strong>{value}</strong><span>{label}</span><p>{detail}</p></article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Education() {
  return (
    <section className="education-section" id="education">
      <div className="page-wrap education-row">
        <div><SectionLabel>Education</SectionLabel><h2>Built on a curious mind.</h2></div>
        <div className="education-card">
          <span className="date-label">EDUCATION · MOROCCO</span>
          <h3>Computer Science &amp; Web Development</h3>
          <p>Focused on modern front-end engineering, accessible design, and building for the web.</p>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [formStatus, setFormStatus] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')
    const email = formData.get('email')
    const subject = formData.get('subject') || `Portfolio message from ${name}`
    const message = formData.get('message')
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`
    const mailto = `mailto:zineb.bzioui01@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    setFormStatus('Your email app should open with your message ready to send. If it does not, email zineb.bzioui01@gmail.com.')
    window.location.href = mailto
  }

  return (
    <footer className="contact-section" id="contact">
      <div className="page-wrap">
        <SectionLabel>Next up</SectionLabel>
        <div className="contact-layout">
          <div><h2>Have a good one in mind?</h2><p>Let's build something thoughtful, fast, and useful — together.</p></div>
          <a className="button button-primary" href="#contact-form">Say hello <span aria-hidden="true">↗</span></a>
        </div>
        <div className="message-panel" id="contact-form">
          <div className="message-intro">
            <span className="message-kicker">A note is a good place to start</span>
            <h3>Send me a message.</h3>
            <p>Tell me a little about what you are working on, or just say hello. Your email app will open with the message ready to send.</p>
            <a href="#contact-form">Prefer the message form <ArrowIcon /></a>
          </div>
          <form className="message-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>
                Your name
                <input autoComplete="name" name="name" placeholder="Jane Smith" required />
              </label>
              <label>
                Email address
                <input autoComplete="email" name="email" type="email" placeholder="jane@example.com" required />
              </label>
            </div>
            <label>
              Subject <span className="optional-label">Optional</span>
              <input name="subject" placeholder="What would you like to talk about?" />
            </label>
            <label>
              Message
              <textarea name="message" rows="5" placeholder="A few details about your project or idea..." required />
            </label>
            <div className="form-submit-row">
              <button className="button button-primary" type="submit">Prepare message <span aria-hidden="true">↗</span></button>
              <p role="status" aria-live="polite">{formStatus}</p>
            </div>
          </form>
        </div>
        <div className="footer-bottom">
          <a className="brand" href="#home"><span className="brand-mark">ZB</span><span>Zineb Bzioui</span></a>
          <span>Front-end developer · Salé, Morocco</span>
          <a href="#contact-form">zineb.bzioui01@gmail.com</a>
          <a href="#home">Back to top ↑</a>
          <span>© 2024 Zineb Bzioui</span>
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Work />
        <About />
        <Experience />
        <Outcomes />
        <Education />
      </main>
      <Contact />
    </>
  )
}

export default App
