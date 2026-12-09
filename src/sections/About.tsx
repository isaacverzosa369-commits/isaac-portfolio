import { MapPin } from 'lucide-react'
import { CVLink, Reveal, SectionHeading, SelectionFrame, Signature } from '../components/Editorial'
import { SkillSticker } from '../components/SkillSticker'
import { asset, portfolio } from '../data/portfolio'

export function About() {
  const { education, experience, portraits } = portfolio
  return <section id="about" className="about section-space" aria-labelledby="about-title">
    <div className="wrap">
      <div className="about-grid">
        <SectionHeading id="about-title" label="02 — About me" title="HELLO." />
        <Reveal className="about-photo">
          <figure>
            <SelectionFrame><img src={asset(portraits.fullBody.path)} alt={portraits.fullBody.alt} width="900" height="1350" loading="lazy" decoding="async" /></SelectionFrame>
            <figcaption className="hand">{portraits.fullBody.placeholder ? '↳ photo placeholder' : portfolio.signature}</figcaption>
          </figure>
          <p className="meta location"><MapPin size={16} /> {portfolio.location}</p>
        </Reveal>
        <Reveal className="biography" delay={0.05}>
          <p className="meta">{portfolio.title}</p>
          {portfolio.biography.map((paragraph, index) => <p key={paragraph} className={index === 0 ? 'lead' : undefined}>{paragraph}</p>)}
          <div className="education">
            <h3>Education</h3>
            <strong>{education.degree}</strong>
            <p>{education.university} · {education.status}</p>
          </div>
          <div className="about-signoff"><CVLink /><Signature /></div>
        </Reveal>
        <Reveal className="about-sidebar" delay={0.1}>
          <h3>Skills</h3>
          <ul className="preview-skills">{portfolio.previewSkills.map(skill => <li key={skill}><SkillSticker skill={skill} /></li>)}</ul>
          <h3>Experience</h3>
          <div className="timeline">
            <p className="meta">Internship</p>
            <strong>{experience.role}</strong>
            <p>{experience.office}</p>
            <details><summary>Responsibilities</summary><ul>{experience.responsibilities.map(item => <li key={item}>{item}</li>)}</ul></details>
          </div>
          <h3>Interests</h3>
          <p>{portfolio.interests.join(' · ')}</p>
        </Reveal>
      </div>
    </div>
  </section>
}
