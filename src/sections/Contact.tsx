import { lazy, Suspense, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useInView } from 'motion/react'
import { SectionHeading } from '../components/Editorial'
import { portfolio } from '../data/portfolio'

const ContactForm = lazy(() => import('./ContactForm'))

export function Contact() {
  const formSlot = useRef<HTMLDivElement>(null)
  const nearForm = useInView(formSlot, { margin: '480px 0px', once: true })
  return <section id="contact" className="contact section-space" aria-labelledby="contact-title">
    <div className="wrap">
      <SectionHeading id="contact-title" label="04 — Contact" title="Let&rsquo;s build something together." />
      <div className="contact-grid">
        <div>
          <p className="contact-intro">Have an idea, project, or opportunity in mind? I’m always open to learning, collaborating, and building something meaningful.</p>
          <ul className="social-list">{portfolio.contact.map(({ label, href }) => {
            const rollingLabel = <span className="social-label">
              <span className="social-label-track">
                {label}
                <span className="social-label-copy" aria-hidden="true">{label}</span>
              </span>
            </span>
            return <li key={label}>
              {href ? <a href={href}>{rollingLabel}<ArrowUpRight size={17} aria-hidden="true" /></a>
                : <span>{rollingLabel}<small className="meta">Not added</small></span>}
            </li>
          })}</ul>
        </div>
        <div className="contact-form-slot" ref={formSlot}>
          {nearForm && <Suspense fallback={<p className="meta" role="status">Loading contact form…</p>}><ContactForm /></Suspense>}
        </div>
      </div>
    </div>
  </section>
}
