import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { m, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { CVLink, Signature, Symbols } from '../components/Editorial'
import { asset, portfolio } from '../data/portfolio'

export function Home() {
  const reduced = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const x = useSpring(pointerX, { stiffness: 145, damping: 21 })
  const y = useSpring(pointerY, { stiffness: 145, damping: 21 })
  const portrait = portfolio.portraits.illustrated
  const letters = ['P', 'O', 'R', 'T', 'F', null, 'L', 'I', 'O']

  return <section className="hero" id="home" aria-labelledby="home-title">
    <div className="wrap hero-inner">
      <div className="masthead" onPointerMove={event => {
        if (event.pointerType !== 'mouse' || reduced) return
        const bounds = event.currentTarget.getBoundingClientRect()
        pointerX.set((event.clientX - bounds.left - bounds.width / 2) * 0.022)
        pointerY.set((event.clientY - bounds.top - bounds.height / 2) * 0.035)
      }} onPointerLeave={() => { pointerX.set(0); pointerY.set(0) }}>
        <div className="poster-meta"><span>{portfolio.masthead}</span><span>{portfolio.year}</span></div>
        <h1 className="masthead-title display" id="home-title">
          <span className="sr-only">Portfolio</span>
          {letters.map((letter, index) => <m.span key={index}
            aria-hidden={letter ? true : undefined}
            className={letter ? 'masthead-letter' : 'masthead-portrait'}
            initial={reduced ? false : { opacity: 0, y: 29, rotate: letter ? 0 : -8 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : Math.abs(index - 5) * 0.045, ease: [0.22, 1, 0.36, 1] }}>
            {letter ?? <m.img src={asset(portrait.path)} alt={portrait.alt}
              width="188" height="197" fetchPriority="high" style={reduced ? undefined : { x, y }} />}
          </m.span>)}
        </h1>
        <div className="hero-note">
          <svg aria-hidden="true" viewBox="0 0 54 58" fill="none">
            <m.path d="M52 52C24 57 12 44 17 8m-9 11L18 4l8 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
              initial={reduced ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduced ? 0 : 0.72, delay: reduced ? 0 : 0.42 }} />
          </svg>
          <span><Signature />{portrait.placeholder && <small className="meta">Illustration placeholder</small>}</span>
        </div>
      </div>
      <m.div className="hero-symbols" aria-hidden="true" initial={reduced ? false : { opacity: 0, rotate: -14 }}
        animate={{ opacity: 1, rotate: 0 }} transition={{ duration: reduced ? 0 : 0.65, delay: reduced ? 0 : 0.25 }}>
        <Symbols />
      </m.div>
      <div className="hero-bottom">
        <div className="hero-intro">
          <p className="hero-tagline">{portfolio.tagline}</p>
          <p className="hero-summary">{portfolio.intro}</p>
          <div className="actions">
            <a className="action action-primary" href="#projects">Explore My Work <ArrowUpRight size={18} /></a>
            <CVLink />
          </div>
        </div>
        <a className="scroll-note hand" href="#projects">Scroll to explore <ArrowDown size={18} /></a>
      </div>
    </div>
  </section>
}
