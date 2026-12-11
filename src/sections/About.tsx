import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { CVLink, Reveal, SectionHeading, Signature } from '../components/Editorial'
import { ExperienceTimeline } from '../components/ExperienceTimeline'
import { ProfileBadge } from '../components/ProfileBadge'
import { asset, portfolio } from '../data/portfolio'

const certificates = [
  { title: 'Cyber Awareness Challenge 2026', issuer: 'U.S. Department of Defense', date: '2026-11-28', issued: 'Nov 28, 2026', file: 'cyber-awareness-challenge-2026.pdf' },
  { title: 'PHP Web Application Framework: CodeIgniter 4 (Intermediate)', issuer: 'DICT Regional Office 8', date: '2026-06-17', issued: 'Jun 17, 2026', file: 'codeigniter-4-intermediate.pdf' },
  { title: 'Shade It with Figma — Workshop Participation', issuer: 'Samar State University', date: '2025-10-15', issued: 'Oct 15, 2025', file: 'figma-workshop.pdf' },
  { title: 'Introduction to HTML', issuer: 'Sololearn', date: '2024-01-15', issued: 'Jan 15, 2024', file: 'introduction-to-html.pdf' },
  { title: 'Introduction to CSS', issuer: 'Sololearn', date: '2024-01-15', issued: 'Jan 15, 2024', file: 'introduction-to-css.pdf' },
]

function certificateOffset(index: number, active: number) {
  const middle = Math.floor(certificates.length / 2)
  return (index - active + certificates.length + middle) % certificates.length - middle
}

export function About() {
  const { education } = portfolio
  const [{ active: activeCertificate, previous }, setCarousel] = useState({ active: 0, previous: 0 })
  const [autoPlay] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [previewFocused, setPreviewFocused] = useState(false)
  const isRotating = autoPlay && !previewFocused
  const certificate = certificates[activeCertificate]
  const moveCertificate = (direction: number) => {
    setCarousel(({ active }) => ({ active: (active + direction + certificates.length) % certificates.length, previous: active }))
  }
  useEffect(() => {
    if (!isRotating) return
    const timer = window.setTimeout(() => {
      setCarousel(({ active }) => ({ active: (active + 1) % certificates.length, previous: active }))
    }, 2000)
    return () => window.clearTimeout(timer)
  }, [activeCertificate, isRotating])
  return <section id="about" className="about section-space" aria-labelledby="about-title">
    <div className="wrap">
      <div className="about-grid">
        <SectionHeading id="about-title" label="02 — About me" title="HELLO." />
        <Reveal className="about-photo">
          <ProfileBadge />
        </Reveal>
        <Reveal className="biography" delay={0.05}>
          <p className="meta">{portfolio.title}</p>
          {portfolio.biography.map((paragraph, index) => <p key={paragraph} className={index === 0 ? 'lead' : undefined}>{paragraph}</p>)}
          <div className="education">
            <h3>Education</h3>
            <strong>{education.degree}</strong>
            <p>{education.university} · {education.status}</p>
          </div>
          <section className="about-interests" aria-labelledby="interests-title">
            <h3 id="interests-title">Interests</h3>
            <p>{portfolio.interests.join(' · ')}</p>
          </section>
          <div className="about-signoff"><CVLink /><Signature /></div>
        </Reveal>
      </div>
      <section id="experience" className="experience" aria-labelledby="experience-title">
        <h3 id="experience-title" className="display">EXPERIENCE.</h3>
        <ExperienceTimeline />
      </section>
      <section className="certificates" aria-labelledby="certificates-title">
        <h3 id="certificates-title" className="display">Certificate Gallery</h3>
        <ul className="certificate-coverflow" tabIndex={0} aria-label="Certificate previews. Use left and right arrow keys to browse."
          onFocus={event => { if (event.target === event.currentTarget) setPreviewFocused(true) }}
          onBlur={event => { if (event.target === event.currentTarget) setPreviewFocused(false) }}
          onKeyDown={event => {
            if (event.target !== event.currentTarget || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return
            event.preventDefault()
            moveCertificate(event.key === 'ArrowLeft' ? -1 : 1)
          }}>
          {certificates.map(({ title, file }, index) => {
            const offset = certificateOffset(index, activeCertificate)
            const wrapped = Math.abs(offset - certificateOffset(index, previous)) > Math.floor(certificates.length / 2)
            const preview = <img src={asset(`certificates/${file.replace(/\.pdf$/, '.jpg')}`)} alt="" loading="lazy" decoding="async" />
            return <li key={file} className="certificate-slide" data-offset={offset} data-wrapped={wrapped}>
              {offset === 0 ? (
                <a href={asset(`certificates/${file}`)} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} certificate PDF in a new tab`}
                  onFocus={() => setPreviewFocused(true)} onBlur={() => setPreviewFocused(false)}>{preview}</a>
              ) : (
                <button type="button" onClick={() => setCarousel({ active: index, previous: activeCertificate })} aria-label={`Show ${title}`} tabIndex={-1}>{preview}</button>
              )}
            </li>
          })}
        </ul>
        <div className="certificate-caption">
          <div className="certificate-details" aria-live={isRotating ? 'off' : 'polite'} aria-atomic="true">
            <div className="certificate-title">
              {certificates.map(({ title, file }) => <strong key={file} aria-hidden="true">{title}</strong>)}
              <strong>{certificate.title}</strong>
            </div>
            <span className="certificate-meta">{certificate.issuer} · <time dateTime={certificate.date}>{certificate.issued}</time></span>
            <a className="certificate-open meta" href={asset(`certificates/${certificate.file}`)} target="_blank" rel="noopener noreferrer"
              onFocus={() => setPreviewFocused(true)} onBlur={() => setPreviewFocused(false)}>View PDF <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </div>
      </section>
    </div>
  </section>
}
