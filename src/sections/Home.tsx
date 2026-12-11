import { Fragment, useId, type CSSProperties } from 'react'
import { Award, GraduationCap } from 'lucide-react'
import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { BrandIcon } from '../components/BrandIcon'
import { CVLink } from '../components/Editorial'
import { asset, portfolio } from '../data/portfolio'

const nameWords = portfolio.name.split(' ')
const mastheadWords = ['HELLO', 'WORLD.']

export function Home({ entered }: { entered: boolean }) {
  const reduced = useReducedMotion()
  const clipId = useId()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const x = useSpring(pointerX, { stiffness: 145, damping: 23 })
  const y = useSpring(pointerY, { stiffness: 145, damping: 23 })
  const counterX = useTransform(x, value => value * -0.5)
  const counterY = useTransform(y, value => value * -0.45)
  const { cutout, fullBody } = portfolio.portraits

  return <section className="hero" id="home" aria-labelledby="home-title">
    <div className="wrap hero-inner" onPointerMove={event => {
      if (event.pointerType !== 'mouse' || reduced) return
      const bounds = event.currentTarget.getBoundingClientRect()
      pointerX.set((event.clientX - bounds.left - bounds.width / 2) * 0.015)
      pointerY.set((event.clientY - bounds.top - bounds.height / 2) * 0.013)
    }} onPointerLeave={() => { pointerX.set(0); pointerY.set(0) }}>
      <p className="poster-meta meta">IT ALL STARTED WITH</p>
      <h1 className="masthead-title display" id="home-title" tabIndex={-1}>
        <span className="sr-only">{mastheadWords.join(' ')}</span>
        {mastheadWords.map((word, wordIndex) => <span key={word} aria-hidden="true" className="masthead-word">
          {[...word].map((letter, index) => <m.span key={index} className="masthead-letter"
            initial={reduced ? false : { opacity: 0, y: 25 }}
            animate={entered ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: reduced ? 0 : 0.48, delay: reduced ? 0 : (wordIndex === 0 ? word.length - 1 - index : index) * 0.042, ease: [0.22, 1, 0.36, 1] }}>
            {letter}
          </m.span>)}
        </span>)}
      </h1>
      <div className="hero-composition">
        <m.div className="hero-identity" initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={entered ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reduced ? 0 : 0.38, delay: reduced ? 0 : 0.16 }}>
          <p className="kicker"><span />Hello, I’m</p>
          <h2 className="hero-typed-name" data-entered={entered}>
            <span className="sr-only">{portfolio.name}</span>
            <span aria-hidden="true">
              {nameWords.map((word, wordIndex) => {
                const start = nameWords.slice(0, wordIndex).join('').length
                return <Fragment key={wordIndex}>
                  {wordIndex > 0 && ' '}
                  <span className="hero-typed-word">
                    {[...word].map((letter, index) => <span
                      className="hero-typed-char"
                      style={{ '--char-index': start + index } as CSSProperties}
                      key={index}>{letter}</span>)}
                  </span>
                </Fragment>
              })}
            </span>
          </h2>
          <p className="hero-role">{portfolio.title}</p>
          <div className="hero-cv">
            <CVLink />
          </div>
        </m.div>
        <m.figure className="hero-portrait" initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={entered ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reduced ? 0 : 0.55, delay: reduced ? 0 : 0.11 }}>
          <m.div className="hero-portrait-art" style={reduced ? undefined : { x, y }}>
            {cutout.crop ? (
              <svg viewBox="200 101 641 855" role="img" aria-label={cutout.alt}>
                <defs><clipPath id={clipId}><path d={cutout.crop.outline} /></clipPath></defs>
                <image href={asset(cutout.path)} width="1024" height="1536" clipPath={`url(#${clipId})`} />
              </svg>
            ) : <img src={asset(fullBody.path)} alt={fullBody.alt} width="900" height="1350" fetchPriority="high" />}
          </m.div>
          <m.ul className="hero-portrait-labels" style={reduced ? undefined : { x: counterX, y: counterY }}>
            <li className="hero-portrait-label meta"><BrandIcon name="react" size={14} /> React</li>
            <li className="hero-portrait-label meta"><BrandIcon name="flutter" size={14} /> Flutter</li>
            <li className="hero-portrait-label meta"><GraduationCap size={14} aria-hidden="true" /> {portfolio.education.status}</li>
            <li className="hero-portrait-label meta"><Award size={14} aria-hidden="true" /> Dean’s List</li>
          </m.ul>
        </m.figure>
        <m.div className="hero-details" initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={entered ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reduced ? 0 : 0.38, delay: reduced ? 0 : 0.21 }}>
          <p className="hero-tagline">{portfolio.tagline}</p>
          <p className="hero-summary">{portfolio.intro}</p>
        </m.div>
      </div>
    </div>
  </section>
}
