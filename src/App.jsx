import './App.css'
import { useEffect } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Download,
  Gamepad2,
  Globe,
  Mail,
  MapPin,
  MonitorSmartphone,
  Phone,
  Wrench,
  X,
} from 'lucide-react'
import {
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useParams,
} from 'react-router-dom'
import {
  contactLinks,
  getCaseStudy,
  profile,
  projectCollections,
  showcaseYears,
  timeline,
} from './siteData'
import profileImage from '../images/profile.png'

const brandMark = 'M/'
const resumeHref = '/Mark-Angelo-Ilagan-Resume.txt'

const navItems = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Work', href: '/#work' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Contact', href: '/#contact' },
]

const skillCards = [
  {
    title: 'Web Development',
    subtitle: 'HTML, CSS, JavaScript, React',
    description: 'Clean front-end implementation with strong layout control.',
    icon: Code2,
  },
  {
    title: 'Roblox Development',
    subtitle: 'Lua, Roblox Studio, UI Systems',
    description: 'Gameplay systems, maintainable structures, and Roblox builds.',
    icon: Gamepad2,
  },
  {
    title: 'Design & Prototyping',
    subtitle: 'Figma, UI/UX, Visual QA',
    description: 'Turning references into interfaces that feel deliberate in-browser.',
    icon: MonitorSmartphone,
  },
  {
    title: 'Tools & Others',
    subtitle: 'Git, APIs, Firebase, Vercel',
    description: 'Practical tooling for shipping cleaner workflows and integrations.',
    icon: Wrench,
  },
]

const featuredProjects = [
  {
    title: projectCollections.roblox.projects[0].title,
    label: 'Roblox Systems Build',
    image: projectCollections.roblox.projects[0].image,
    route: `/case-study/${projectCollections.roblox.projects[0].slug}`,
  },
  {
    title: showcaseYears[0].entries[0].title,
    label: 'Internal Tooling',
    image: showcaseYears[0].entries[0].image,
    route: showcaseYears[0].entries[0].route,
  },
  {
    title: projectCollections['web-funnels'].projects[0].title,
    label: 'Responsive Website Build',
    image: projectCollections['web-funnels'].projects[0].image,
    route: `/case-study/${projectCollections['web-funnels'].projects[0].slug}`,
  },
]

const archiveCards = showcaseYears.flatMap((group) =>
  group.entries.map((entry) => ({
    ...entry,
    year: group.year,
  })),
)

const contactMap = Object.fromEntries(contactLinks.map((item) => [item.label, item]))

const homeExperienceMeta = {
  'Freelance Full Stack Game Developer': {
    period: '2022 â€” Present',
    company: 'Web & Roblox',
    summary: 'Built client-facing Roblox systems and front-end experiences with maintainable structure.',
  },
  'Information Technology Intern': {
    period: '2025',
    company: 'Atlantic Gulf and Pacific',
    summary: 'Supported IT operations and built an internal attendance workflow for cleaner records.',
  },
  'BS Information Technology': {
    period: '2021 â€” 2025',
    company: 'University of Batangas',
    summary: 'Developed foundations in development, systems thinking, troubleshooting, and implementation.',
  },
}

function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  return null
}

function App() {
  return (
    <div className="app-shell">
      <ScrollToTop />
      <SiteBackground />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/showcase" element={<ShowcasePage />} />
        <Route
          path="/roblox"
          element={<ProjectIndex page={projectCollections.roblox} categoryId="roblox" />}
        />
        <Route
          path="/web-funnels"
          element={
            <ProjectIndex
              page={projectCollections['web-funnels']}
              categoryId="web-funnels"
            />
          }
        />
        <Route path="/case-study/:slug" element={<CaseStudyPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

function SiteBackground() {
  return (
    <div aria-hidden="true" className="site-background">
      <div className="site-background__glow site-background__glow--left" />
      <div className="site-background__glow site-background__glow--right" />
      <div className="site-background__mesh" />
    </div>
  )
}

function Navbar() {
  return (
    <header className="topbar shell">
      <Link className="brand" to="/">
        <span className="brand__mark">{brandMark}</span>
        <span className="brand__name">{profile.name}</span>
      </Link>

      <nav className="topbar__nav" aria-label="Primary">
        {navItems.map((item) => (
          <a key={item.label} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="topbar__actions">
        <a className="button button--primary button--compact" href="/#contact">
          Let&apos;s work together
          <ArrowUpRight size={14} strokeWidth={2} />
        </a>
        <button
          type="button"
          className="topbar__close"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <X size={16} strokeWidth={2.1} />
        </button>
      </div>
    </header>
  )
}

function HomePage() {
  const homeTimeline = [timeline[1], timeline[0], timeline[2]].filter(Boolean)

  return (
    <main className="shell home-page" id="home">
      <section className="hero-grid">
        <div className="hero-copy" id="about">
          <SectionEyebrow title="Creative developer" />
          <h1>
            Building immersive experiences on the web and in <span>Roblox.</span>
          </h1>
          <p>
            I blend clean code with thoughtful design to build web experiences and Roblox systems
            that people love.
          </p>
          <div className="hero-copy__actions">
            <a className="button button--primary" href="#work">
              View my work
              <ArrowRight size={14} strokeWidth={2} />
            </a>
            <a className="button button--secondary" href="#experience">
              About me
            </a>
          </div>
        </div>

        <div className="hero-portrait">
          <img src={profileImage} alt={`${profile.name} portrait`} />
        </div>

        <aside className="connect-card" id="contact">
          <SectionEyebrow title="Let&apos;s connect" />
          <p>
            Open to freelance projects, front-end implementation work, and Roblox collaborations.
          </p>
          <div className="connect-card__rows">
            <ContactRow icon={Mail} item={contactMap.Email} />
            <ContactRow icon={MapPin} item={contactMap.Location} />
            <ContactRow icon={Globe} item={contactMap.LinkedIn} />
            <ContactRow icon={Phone} item={contactMap.Phone} />
          </div>
          <a className="connect-card__download" href={resumeHref} download>
            <span>Download Resume</span>
            <Download size={14} strokeWidth={2} />
          </a>
        </aside>
      </section>

      <section className="resume-board">
        <div className="resume-board__experience" id="experience">
          <SectionEyebrow title="Experience" />
          <div className="experience-list">
            {homeTimeline.map((entry) => (
              <article key={entry.title} className="experience-item">
                <p className="experience-item__period">
                  {homeExperienceMeta[entry.title]?.period ?? formatPeriod(entry.period)}
                </p>
                <div className="experience-item__dot" />
                <div className="experience-item__content">
                  <h3>{entry.title}</h3>
                  <p className="experience-item__meta">
                    {homeExperienceMeta[entry.title]?.company ?? 'Portfolio'}
                  </p>
                  <p>{homeExperienceMeta[entry.title]?.summary ?? entry.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="resume-board__main">
          <section className="skills-panel" id="skills">
            <SectionHeader title="Skills" />
            <div className="skill-grid">
              {skillCards.map((card) => (
                <SkillCard key={card.title} card={card} />
              ))}
            </div>
          </section>

          <section className="featured-panel" id="work">
            <div className="featured-panel__header">
              <SectionHeader title="Featured Work" />
              <Link className="inline-link" to="/showcase">
                View all projects
                <ArrowRight size={14} strokeWidth={2} />
              </Link>
            </div>
            <div className="featured-grid">
              {featuredProjects.map((project) => (
                <FeaturedWorkCard key={project.title} project={project} />
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  )
}

function ShowcasePage() {
  return (
    <main className="shell inner-page">
      <section className="page-hero">
        <SectionEyebrow title="Project archive" />
        <h1>Work archive, project tracks, and selected builds.</h1>
        <p>
          A clearer index of shipped systems, responsive front-end work, and the portfolio tracks
          behind them.
        </p>
        <div className="hero-copy__actions">
          <Link className="button button--secondary" to="/">
            <ArrowLeft size={14} strokeWidth={2} />
            Back home
          </Link>
        </div>
      </section>

      <section className="archive-tracks">
        <ArchiveTrackCard
          title={projectCollections.roblox.title}
          subtitle={projectCollections.roblox.subtitle}
          route="/roblox"
          image={projectCollections.roblox.projects[0].image}
        />
        <ArchiveTrackCard
          title={projectCollections['web-funnels'].title}
          subtitle={projectCollections['web-funnels'].subtitle}
          route="/web-funnels"
          image={projectCollections['web-funnels'].projects[0].image}
        />
      </section>

      <section className="archive-panel">
        <div className="featured-panel__header">
          <SectionHeader title="Yearly archive" />
        </div>
        <div className="archive-grid">
          {archiveCards.map((entry) => (
            <ArchiveProjectCard key={`${entry.year}-${entry.title}`} entry={entry} />
          ))}
        </div>
      </section>
    </main>
  )
}

function ProjectIndex({ page, categoryId }) {
  return (
    <main className="shell inner-page">
      <section className="page-hero">
        <SectionEyebrow title="Portfolio track" />
        <h1>{page.title}</h1>
        <p>{page.subtitle}</p>
        <div className="hero-copy__actions">
          <Link className="button button--secondary" to="/showcase">
            <ArrowLeft size={14} strokeWidth={2} />
            Back to showcase
          </Link>
        </div>
      </section>

      <section className="archive-panel">
        <div className="featured-panel__header">
          <SectionHeader
            title={categoryId === 'roblox' ? 'Roblox projects' : 'Web projects'}
          />
        </div>
        <div className="archive-grid archive-grid--projects">
          {page.projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </main>
  )
}

function CaseStudyPage() {
  const { slug } = useParams()
  const caseStudy = getCaseStudy(slug)

  if (!caseStudy) {
    return <Navigate to="/" replace />
  }

  return (
    <main className="shell inner-page">
      <section className="case-hero">
        <div className="case-hero__copy">
          <SectionEyebrow title={caseStudy.kicker} />
          <h1>{caseStudy.heading}</h1>
          <p>{caseStudy.overview}</p>
          <div className="hero-copy__actions">
            <Link className="button button--secondary" to="/showcase">
              <ArrowLeft size={14} strokeWidth={2} />
              Back to showcase
            </Link>
          </div>
        </div>
        <div
          className="case-hero__visual"
          style={{ '--card-image': `url(${caseStudy.heroImage})` }}
        />
      </section>

      <section className="case-details">
        <DetailCard title="Overview" body={caseStudy.overview} />
        <DetailCard title="Problem" body={caseStudy.problem} />
        <DetailCard title="Solution" body={caseStudy.solution} />
        <DetailCard title="Result" body={caseStudy.result} />
        <article className="detail-card">
          <h2>Systems built</h2>
          <ul>
            {caseStudy.systemsBuilt.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="detail-card">
          <h2>Tech stack</h2>
          <div className="tag-list">
            {caseStudy.techStack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </article>
      </section>
    </main>
  )
}

function ContactRow({ icon: Icon, item }) {
  return (
    <a className="contact-row" href={item.href} target="_blank" rel="noreferrer">
      <span className="contact-row__icon">
        <Icon size={14} strokeWidth={2} />
      </span>
      <span>{item.value}</span>
    </a>
  )
}

function SectionEyebrow({ title }) {
  return <p className="section-eyebrow">{title}</p>
}

function SectionHeader({ title }) {
  return (
    <div className="section-header">
      <span className="section-header__dot" />
      <p>{title}</p>
    </div>
  )
}

function SkillCard({ card }) {
  const Icon = card.icon

  return (
    <article className="skill-card">
      <span className="skill-card__icon">
        <Icon size={18} strokeWidth={2} />
      </span>
      <h3>{card.title}</h3>
      <p className="skill-card__subtitle">{card.subtitle}</p>
      <p>{card.description}</p>
    </article>
  )
}

function FeaturedWorkCard({ project }) {
  return (
    <article className="featured-card">
      <div className="featured-card__image" style={{ '--card-image': `url(${project.image})` }} />
      <div className="featured-card__body">
        <p>{project.title}</p>
        <span>{project.label}</span>
      </div>
      <Link className="featured-card__link" to={project.route} aria-label={`Open ${project.title}`}>
        <ArrowUpRight size={14} strokeWidth={2} />
      </Link>
    </article>
  )
}

function ArchiveTrackCard({ title, subtitle, route, image }) {
  return (
    <article className="archive-track">
      <div className="archive-track__visual" style={{ '--card-image': `url(${image})` }} />
      <div className="archive-track__body">
        <h2>{title}</h2>
        <p>{subtitle}</p>
        <Link className="inline-link" to={route}>
          Open track
          <ArrowRight size={14} strokeWidth={2} />
        </Link>
      </div>
    </article>
  )
}

function ArchiveProjectCard({ entry }) {
  return (
    <article className="archive-project">
      <div className="archive-project__visual" style={{ '--card-image': `url(${entry.image})` }} />
      <div className="archive-project__body">
        <p className="archive-project__year">{entry.year}</p>
        <h3>{entry.title}</h3>
        <p>{entry.description}</p>
        <div className="tag-list">
          {entry.techniques.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        {entry.route ? (
          <Link className="inline-link" to={entry.route}>
            View case study
            <ArrowRight size={14} strokeWidth={2} />
          </Link>
        ) : null}
      </div>
    </article>
  )
}

function ProjectCard({ project }) {
  return (
    <article className="archive-project">
      <div
        className="archive-project__visual"
        style={{ '--card-image': `url(${project.image})` }}
      />
      <div className="archive-project__body">
        <p className="archive-project__year">{project.goal}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tag-list">
          {project.tech.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <Link className="inline-link" to={`/case-study/${project.slug}`}>
          View case study
          <ArrowRight size={14} strokeWidth={2} />
        </Link>
      </div>
    </article>
  )
}

function DetailCard({ title, body }) {
  return (
    <article className="detail-card">
      <h2>{title}</h2>
      <p>{body}</p>
    </article>
  )
}

function formatPeriod(period) {
  if (period === '2022 - Present') return '2022 â€” Present'
  if (period === '2021 - 2025') return '2021 â€” 2025'
  return '2025'
}

export default App
