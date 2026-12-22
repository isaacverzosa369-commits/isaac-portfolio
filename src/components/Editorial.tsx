import { Fragment, type ReactNode } from 'react'
import { m, useReducedMotion } from 'motion/react'
import { ArrowDownToLine, ArrowUpRight } from 'lucide-react'
import { asset, portfolio } from '../data/portfolio'

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion()
  return <m.div className={className}
    initial={reduced ? false : { y: 21, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={reduced ? { duration: 0 } : { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}>
    {children}
  </m.div>
}

export function SectionHeading({ id, label, title, children }: { id: string; label: string; title: string; children?: ReactNode }) {
  const reduced = useReducedMotion()
  return <Reveal className="section-heading">
    <p className="kicker"><span />{label}</p>
    <h2 id={id} className="display">
      {title.split(' ').map((word, i) => <Fragment key={i}>{i > 0 && ' '}<m.span
        style={{ display: 'inline-block' }}
        initial={reduced ? false : { opacity: 0, y: 30, rotateX: -35 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true }}
        transition={{ duration: .62, delay: i * .06, ease: [.2, .8, .3, 1] }}>
        {word}
      </m.span></Fragment>)}
    </h2>
    {children}
  </Reveal>
}

export function Symbols({ className = '' }: { className?: string }) {
  return <span className={`symbols ${className}`} aria-hidden="true">
    <svg viewBox="0 0 40 40"><path d="M20 0c3 12 7 13 17 3-6 12-5 16 3 17-12 3-13 7-3 17-12-6-16-5-17 3-3-12-7-13-17-3 6-12 5-16-3-17C12 17 13 13 3 3 15 9 19 8 20 0Z" /></svg>
    <svg viewBox="0 0 40 40"><path d="M20 0c3 12 8 17 20 20-12 3-17 8-20 20C17 28 12 23 0 20 12 17 17 12 20 0Z" /></svg>
    <svg viewBox="0 0 40 40"><path d="M20 20C6 9 18-6 25 4c3 5 0 11-5 16 11-14 26-2 16 5-5 3-11 0-16-5 14 11 2 26-5 16-3-5 0-11 5-16C9 34-6 22 4 15c5-3 11 0 16 5Z" /></svg>
  </span>
}

export function CVLink({ view = false }: { view?: boolean }) {
  if (view) return <a className="action action-outline" href={asset(portfolio.cv.path)} target="_blank" rel="noopener noreferrer">
    View CV <ArrowUpRight size={17} aria-hidden="true" />
  </a>
  return <a className="action action-outline" href={asset(portfolio.cv.path)} download
    aria-label={portfolio.cv.placeholder ? 'Download CV placeholder' : 'Download CV'}>
    Download CV <ArrowDownToLine size={17} />
    {portfolio.cv.placeholder && <span className="cv-mark">Sample</span>}
  </a>
}
