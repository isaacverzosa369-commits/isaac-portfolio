import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X, GraduationCap, ShoppingBag, Siren, Wrench, Signal, Wifi, BatteryFull } from 'lucide-react'
import { SectionHeading } from '../components/Editorial'
import { asset } from '../data/portfolio'
import { projects, type Project } from '../data/projects'

function PhonePreview({ file, alt }: { file: string; alt: string }) {
  return (
    <div className="iphone">
      <div className="iphone-display">
        <div className="iphone-status" aria-hidden="true">
          9:41
          <span><Signal /><Wifi /><BatteryFull /></span>
        </div>
        <div className="iphone-app">
          <img decoding="async" src={asset('images/projects/' + file)} alt={alt} />
        </div>
      </div>
    </div>
  )
}

function ProjectImage({ project }: { project: Project }) {
  if (!project.image) return null
  const { width, height } = project.imageSize ?? { width: 560, height: 320 }
  if (project.slug === 'dasig') return <div className="dasig-poster">
    <div className="dasig-poster-heading">
      <p className="meta">DASIG / Emergency response</p>
      <p className="display">Call for help.<br /><span>Find safe shelter.</span></p>
    </div>
    <img src={asset(project.image)} alt="DASIG SOS Home and Evacuation Centers screens side by side" loading="lazy" decoding="async" width={width} height={height} />
  </div>
  return <img src={asset(project.image)} alt={`${project.title} project screenshot`} loading="lazy" decoding="async" width={width} height={height} />
}

export function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => { dialog.current?.showModal() }, [])

  return <dialog ref={dialog} className="project-dialog" onClose={onClose} aria-labelledby="project-dialog-title" data-lenis-prevent>
    <div className="dialog-inner">
      <form method="dialog"><button type="submit" className="dialog-close" aria-label="Close project"><X /></button></form>
      <p className="kicker">{project.category}</p>
      <h2 id="project-dialog-title" className="display">{project.title}</h2>
      <ProjectImage project={project} />
      <p>{project.description}</p>
      <h3>Features</h3>
      <ul className="feature-list">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
      <ul className="tech-tags" aria-label="Technologies">{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
      {(project.github || project.demo) && <div className="actions">
        {project.github && <a className="action action-outline" href={project.github}>GitHub <ArrowUpRight size={16} /></a>}
        {project.demo && <a className="action action-outline" href={project.demo} target="_blank" rel="noopener noreferrer">Live Demo <ArrowUpRight size={16} aria-hidden="true" /></a>}
      </div>}
    </div>
  </dialog>
}

const highlights = {
  agms: {
    icon: GraduationCap, type: 'Web application', field: 'Education',
    summary: 'A grade management system for the College of Arts and Sciences at Samar State University.',
    detail: 'Instructors submit grades, chairpersons verify them, and students can check their results once approved.',
    fact: ['4', 'User roles'],
  },
  swiftbuy: {
    icon: ShoppingBag, type: 'Web application', field: 'E-commerce',
    summary: 'An online storefront where shoppers can browse the latest products.',
    detail: 'Administrators can add products and edit listings in the same app. A MySQL database keeps the catalog up to date.',
    fact: ['2', 'User roles'],
  },
  dasig: {
    icon: Siren, type: 'Mobile application', field: 'Public safety',
    summary: 'A mobile app for disaster alerts and emergency response.',
    detail: 'Residents can call for help and find evacuation centers. Dispatchers and responders use the app to coordinate assistance.',
    fact: ['4', 'User roles'],
  },
  snapfix: {
    icon: Wrench, type: 'Web application', field: 'Campus services',
    summary: 'A classroom repair reporting system for Samar State University.',
    detail: 'Students can attach photos to their reports and follow repair progress. Staff can track requests and see which classrooms need attention.',
    fact: ['1', 'University'],
  },
}

function ProjectOverview({ project, index }: { project: Project; index: number }) {
  const { icon: Icon, type, field, summary, detail, fact } = highlights[project.slug as keyof typeof highlights]
  const stats = [fact, [project.features.length, 'Core features'], [project.technologies.length, 'Technologies']]
  return <>
    <p className="work-meta">0{index + 1} &ensp; {type} &ensp;&middot;&ensp; {field}</p>
    <h3><span><Icon aria-hidden="true" /></span>{project.title}</h3>
    <p className="work-summary">{summary}</p>
    <p className="work-detail">{detail}</p>
    <dl className="work-facts">
      {stats.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
  </>
}

// Vertical travel between project centers, in small viewport heights.
const slideTravel = 155
const stageHeight = (projects.length - 1) * slideTravel + 100

export function Projects() {
  const stage = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const line = useRef<HTMLSpanElement>(null)
  const [current, setCurrent] = useState(0)
  useEffect(() => {
    const element = stage.current
    if (!element) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let previousTime = 0
    let filtered = 0
    let position = 0
    let target = 0
    let active = -1

    function paint() {
      const index = Math.round(position)
      if (track.current) track.current.style.transform = `translate3d(${-100 * position}%, 0, 0)`
      if (line.current) line.current.style.transform = `scaleX(${(position + 1) / projects.length})`
      if (active !== index) {
        active = index
        setCurrent(index)
      }
    }

    function tick(time: number) {
      // Follow wheel and touch input at the same rate on 60 and 120 Hz screens.
      const elapsed = Math.min(48, Math.max(0, time - previousTime))
      previousTime = time
      // Two smoothing stages soften both the start and stop without bouncing.
      const dt = elapsed / 74
      const decay = Math.exp(-dt)
      const delta = filtered - target
      position = target + (position - target + delta * dt) * decay
      filtered = target + delta * decay
      if (Math.max(Math.abs(target - position), Math.abs(target - filtered)) < .0001) {
        position = target
        filtered = target
      }
      paint()
      frame = position === target && filtered === target ? 0 : requestAnimationFrame(tick)
    }

    function update() {
      if (!element) return
      const { top, height } = element.getBoundingClientRect()
      const step = height * slideTravel / stageHeight
      if (!step) return
      const progress = Math.max(0, Math.min(projects.length - 1, -top / step))
      const base = Math.floor(progress)
      // Keep a reading zone around each anchor and ease into the moving track.
      const t = Math.max(0, Math.min(1, (progress - base - .14) / .72))
      const edge = .16
      const d = Math.min(t, 1 - t)
      const eased = (d < edge ? d * d / (2 * edge) : d - edge / 2) / (1 - edge)
      target = base + (t < .5 ? eased : 1 - eased)

      if (active < 0 || reduced.matches) {
        cancelAnimationFrame(frame)
        frame = 0
        if (reduced.matches) target = Math.round(progress)
        filtered = target
        position = target
        paint()
      } else if (!frame && position !== target) {
        previousTime = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(element)
    reduced.addEventListener('change', update)
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      reduced.removeEventListener('change', update)
      window.removeEventListener('scroll', update)
    }
  }, [])
  const [selected, setSelected] = useState<Project | null>(null)
  const opener = useRef<HTMLButtonElement | null>(null)
  return <section id="projects" className="projects section-space" aria-labelledby="projects-title">
    <div className="wrap">
      <SectionHeading id="projects-title" label="01 — Projects" title="Selected work.">
        <p>Web and mobile projects for classrooms, local communities and online shopping.</p>
      </SectionHeading>
    </div>
      <div className="project-grid" ref={stage} style={{ height: stageHeight + 'svh' }}>
        {projects.map((project, index) => <div key={project.slug} id={project.slug}
          className="project-anchor" style={{ top: index * slideTravel + 'svh' }} aria-hidden="true" />)}
        <div className="project-stage" role="region" aria-roledescription="carousel" aria-label="Selected projects">
          <div className="project-window">
            <div className="project-track" ref={track}>
              {projects.map((project, index) => <article className="project-entry" key={project.slug}
                inert={index !== current} aria-label={project.title}>
                <figure className="work-screen" data-mobile={project.slug === 'dasig'}>
                  {project.slug === 'dasig' ? (
                    <>
                      <PhonePreview file="dasig.jpg" alt="DASIG emergency assistance screen" />
                      <PhonePreview file="dasig-evacuation.jpg" alt="DASIG evacuation center map" />
                    </>
                  ) : project.image && <img decoding="async" src={asset(project.image)} alt={project.title + ' app preview'} />}
                </figure>
                <div className="project-copy">
                  <ProjectOverview project={project} index={index} />
                  <div className="actions">
                    <button type="button" className="text-action" aria-label={`Read the story: ${project.title}`} onClick={event => {
                      opener.current = event.currentTarget
                      setSelected(project)
                    }}>Read the story</button>
                    {project.demo && <a className="text-action" href={project.demo} target="_blank" rel="noopener noreferrer">Live Demo <ArrowUpRight size={18} aria-hidden="true" /></a>}
                  </div>
                </div>
              </article>)}
            </div>
          </div>
        <nav className="work-tabs" aria-label="Jump to a project">
          <span ref={line} aria-hidden="true" />
          {projects.map(project => <a key={project.slug} aria-current={projects[current].slug === project.slug ? "location" : undefined} href={'#' + project.slug}>{project.title}</a>)}
        </nav>
        </div>
      </div>
    {selected && <ProjectDialog project={selected} onClose={() => {
      setSelected(null)
      opener.current?.focus()
    }} />}
  </section>
}
