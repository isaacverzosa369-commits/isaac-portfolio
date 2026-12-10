import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import { Reveal, SectionHeading } from '../components/Editorial'
import { asset } from '../data/portfolio'
import { projects, type Project } from '../data/projects'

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

function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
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

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const opener = useRef<HTMLButtonElement | null>(null)
  const reduced = useReducedMotion()
  return <section id="projects" className="projects section-space" aria-labelledby="projects-title">
    <div className="wrap">
      <SectionHeading id="projects-title" label="01 — Projects" title="SELECTED WORK.">
        <p>A collection of applications and systems I’ve designed and developed throughout my journey in information technology.</p>
      </SectionHeading>
      <div className="project-grid">
        {projects.map((project, index) => <Reveal className="project-entry" key={project.slug} delay={(index % 2) * 0.1}>
          <article>
            <m.figure className="polaroid"
              initial={reduced ? false : { rotateX: 13 }}
              whileInView={{ rotateX: 0 }} viewport={{ once: true }}
              transition={{ duration: reduced ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}>
              <span aria-hidden="true" className="tape" />
              {project.image ? <ProjectImage project={project} /> : <div className="project-cover display" aria-hidden="true">{project.title}</div>}
              <figcaption><span className="meta">{project.category}</span><span className="hand">No. 0{index + 1}</span></figcaption>
            </m.figure>
            <div className="project-copy">
              <p className="meta project-category">{project.category}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="tech-tags" aria-label="Technologies">{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
              <div className="actions">
                <button type="button" className="text-action" aria-label={`View Project: ${project.title}`} onClick={event => {
                  opener.current = event.currentTarget
                  setSelected(project)
                }}>View Project <ArrowUpRight size={18} /></button>
                {project.demo && <a className="text-action" href={project.demo} target="_blank" rel="noopener noreferrer">Live Demo <ArrowUpRight size={18} aria-hidden="true" /></a>}
              </div>
            </div>
          </article>
        </Reveal>)}
      </div>
    </div>
    {selected && <ProjectDialog project={selected} onClose={() => {
      setSelected(null)
      opener.current?.focus()
    }} />}
  </section>
}
