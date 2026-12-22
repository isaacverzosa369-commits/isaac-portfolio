import { useInView } from 'motion/react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, Pause, Play } from 'lucide-react'
import { CVLink, Reveal, SectionHeading } from '../components/Editorial'
import { ExperienceTimeline } from '../components/ExperienceTimeline'
import { ProfileBadge } from '../components/ProfileBadge'
import { asset, portfolio } from '../data/portfolio'

const certificates = [
  ['Introduction to HTML', 'introduction-to-html'],
  ['Cyber Awareness Challenge 2026', 'cyber-awareness-challenge-2026'],
  ['CodeIgniter 4 (Intermediate)', 'codeigniter-4-intermediate'],
  ['Figma Workshop', 'figma-workshop'],
  ['Introduction to CSS', 'introduction-to-css'],
]

function CertificateGallery() {
  const strip = useRef<HTMLDivElement>(null)
  const visible = useInView(strip)
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [interacting, setInteracting] = useState(false)

  useLayoutEffect(() => {
    const row = strip.current!
    const center = () => { row.scrollLeft = (row.scrollWidth - row.clientWidth) / 2 }
    const observer = new ResizeObserver(center)
    observer.observe(row)
    center()
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!visible || paused || interacting) return
    const row = strip.current!
    let frame = 0
    let last = performance.now()
    let remainder = 0
    function tick(now: number) {
      const distance = remainder + Math.min(now - last, 50) * 0.034
      last = now
      const step = Math.floor(distance)
      remainder = distance - step
      if (step && !row.matches(':focus-within')) row.scrollLeft += step
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [visible, paused, interacting])

  return <section id="certificates" className="certificates" aria-labelledby="certificates-title">
    <div className="wrap certificate-header">
      <h3 id="certificates-title" className="display">Certificates.</h3>
      <button type="button" aria-label={paused ? 'Play certificate gallery' : 'Pause certificate gallery'}
        onClick={() => setPaused(!paused)}>
        {paused ? <Play size={17} /> : <Pause size={17} />}
      </button>
    </div>
    <div className="certificate-strip" ref={strip} data-lenis-prevent-horizontal=""
      onPointerEnter={e => { if (e.pointerType === 'mouse') setInteracting(true) }}
      onPointerLeave={() => setInteracting(false)}
      onTouchStart={() => setPaused(true)}
      onScroll={e => {
        const row = e.currentTarget
        if (row.matches(':focus-within')) return
        const cycle = row.scrollWidth / 3
        if (row.scrollLeft < cycle / 2) row.scrollLeft += cycle
        else if (row.scrollLeft > cycle * 1.5) row.scrollLeft -= cycle
      }}
      onKeyDown={e => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
        e.preventDefault()
        const links = Array.from(e.currentTarget.querySelectorAll<HTMLAnchorElement>('a[tabindex="0"]'))
        const index = links.indexOf(e.target as HTMLAnchorElement)
        links[(index + (e.key === 'ArrowLeft' ? -1 : 1) + links.length) % links.length].focus()
      }}>
      {[0, 1, 2].map(copy => <div className="certificate-set" key={copy} aria-hidden={copy !== 1}>
        {certificates.map(([title, file]) => <a key={file} tabIndex={copy === 1 ? 0 : -1}
          href={asset('certificates/' + file + '.pdf')} target="_blank" rel="noopener noreferrer"
          onMouseDown={e => e.preventDefault()}
          onFocus={e => {
            if (copy === 1) e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center' })
          }}>
          <img src={asset('certificates/' + file + '.jpg')} loading="lazy" decoding="async" alt="" />
          <span>View PDF <ArrowUpRight size={15} /></span>
          <strong>{title}</strong>
        </a>)}
      </div>)}
    </div>
  </section>
}

export function About() {
  return <section id="about" className="about section-space" aria-labelledby="about-title">
    <div className="wrap">
      <div className="about-grid">
        <SectionHeading id="about-title" label="02 — About me" title="Behind the work." />
        <Reveal className="about-photo">
          <ProfileBadge />
        </Reveal>
        <Reveal className="biography" delay={0.05}>
          <p className="meta">{portfolio.title}</p>
          {portfolio.biography.map((paragraph, index) => <p key={paragraph} className={index === 0 ? 'lead' : undefined}>{paragraph}</p>)}
          <section className="about-interests" aria-labelledby="interests-title">
            <h3 id="interests-title">Interests</h3>
            <p>{portfolio.interests.join(' · ')}</p>
          </section>
          <div className="about-signoff"><CVLink /></div>
        </Reveal>
      </div>
      <section id="experience" className="experience" aria-labelledby="experience-title">
        <Reveal><h3 id="experience-title">Experience <span>&amp; education.</span></h3></Reveal>
        <ExperienceTimeline />
      </section>
    </div>
    <CertificateGallery />
  </section>
}
