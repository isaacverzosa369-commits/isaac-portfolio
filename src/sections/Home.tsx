import { useId, useRef, useState } from 'react'
import { Award, GraduationCap } from 'lucide-react'
import { m, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { BrandIcon } from '../components/BrandIcon'
import { SkillSticker } from '../components/SkillSticker'
import { skillGroups } from '../data/skills'
import { asset, portfolio } from '../data/portfolio'

import './Home.css'

function ToolRows() {
  const rows = useRef<HTMLDivElement>(null)
  const visible = useInView(rows)
  const tools = [...new Set(skillGroups.flatMap(group => group.skills))]
  return <div className="tool-rows" ref={rows} data-visible={visible}>
    <p>Tools I work with</p>
    {[tools.slice(0, 10), tools.slice(10, 20)].map((row, i) =>
      <div className="tool-row" key={i} aria-hidden="true">
        {[0, 1, 2].map(copy => <div key={copy}>{row.map(skill =>
          <SkillSticker key={skill} skill={skill} />)}</div>)}
      </div>)}
  </div>
}

export function Home() {
  const statement = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: statement,
    offset: ['start start', 'end end'],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 32 })
  const phases = [0, .12, .5, .85, 1]
  const rotateX = useTransform(progress, phases, [42, 38, 0, -24, -36])
  const y = useTransform(progress, phases, [520, 220, 0, -180, -320])
  const z = useTransform(progress, phases, [-30, -10, 25, 45, 60])
  const opacity = useTransform(progress, phases, [0, 1, 1, 1, 0])
  const transform = useTransform(() => `rotateX(${rotateX.get()}deg) translate3d(0,${y.get()}px,${z.get()}px)`)
  const copy = portfolio.tagline + ' ' + portfolio.intro
  const phrases = copy.split(/(Isaac|Samar State University|problem-first, technology-second approach[.]|build solutions that matter[.])/g)

  return <>
    <PortraitHero />
    <ToolRows />
    <div className="intro-travel" ref={statement}>
      <div id="intro" className="intro-anchor" />
      <div className="home-statement">
      <m.p style={reduced ? undefined : { transform, opacity }}>{phrases.map((phrase, index) => index % 2
        ? <strong key={index}>{phrase}</strong>
        : phrase)}</m.p>
      </div>
    </div>
  </>
}

function PortraitHero() {
  const reduced = useReducedMotion()
  const [showBadges, setShowBadges] = useState(false)
  const hero = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })
  const visible = useInView(hero)
  const nameX = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const rolesX = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.06])
  const fade = useTransform(scrollYProgress, [0, .6], [1, 0])
  const clipId = useId()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const x = useSpring(pointerX, { stiffness: 145, damping: 23 })
  const y = useSpring(pointerY, { stiffness: 145, damping: 23 })
  const counterX = useTransform(x, value => value * -0.5)
  const counterY = useTransform(y, value => value * -0.45)
  const { cutout, fullBody } = portfolio.portraits

  return <section ref={hero} data-visible={visible} className="hero" id="home" aria-labelledby="home-title">
    <div className="wrap hero-inner" onPointerMove={event => {
      if (event.pointerType !== 'mouse' || reduced) return
      const bounds = event.currentTarget.getBoundingClientRect()
      pointerX.set((event.clientX - bounds.left - bounds.width / 2) * 0.015)
      pointerY.set((event.clientY - bounds.top - bounds.height / 2) * 0.013)
    }} onPointerLeave={() => { pointerX.set(0); pointerY.set(0) }}>
      <p className="salute">Kumusta? I&rsquo;m</p>
      <m.h1 id="home-title" style={reduced ? undefined : { x: nameX }}>
        <span className="sr-only">{portfolio.name}</span>
        <span className="name-loop" aria-hidden="true">
          {[0,1,2,3].map(i => <span key={i}>{portfolio.signature}</span>)}
        </span>
      </m.h1>
      <m.div style={reduced ? undefined : { x: rolesX }}><div className="role-loop" aria-hidden="true">
        {[0,1,2,3].map(i => <span key={i}>IT Student &nbsp; &bull; &nbsp; Web Developer &nbsp; &bull; &nbsp; Mobile Developer &nbsp; &bull; &nbsp; Freelancer &nbsp; &bull; &nbsp;</span>)}
      </div>
      </m.div>
      <m.div className="hero-notes" style={reduced ? undefined : { opacity: fade }}>
        <p><strong>Web &amp; mobile developer</strong><br />{portfolio.education.university}<br />{portfolio.location}</p>
        <p>Available for internships<br /><a href={asset(portfolio.cv.path)} download>Download CV &darr;</a><br /><a href="#intro">Scroll &darr;</a></p>
      </m.div>
        <m.figure className="hero-portrait" style={reduced ? undefined : { y: portraitY, scale: portraitScale }} initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduced ? 0 : 0.55, delay: reduced ? 0 : 0.11 }}>
          <m.button type="button" className="hero-portrait-art"
            aria-label="Portrait badges" aria-expanded={showBadges}
            onClick={() => setShowBadges(value => !value)}
            onBlur={() => setShowBadges(false)}
            onKeyDown={event => { if (event.key === 'Escape') setShowBadges(false) }}
            style={reduced ? undefined : { x, y }}>
            {cutout.crop ? (
              <svg viewBox="200 101 641 855" role="img" aria-label={cutout.alt}>
                <defs><clipPath id={clipId}><path d={cutout.crop.outline} /></clipPath></defs>
                <image href={asset(cutout.path)} width="1024" height="1536" clipPath={`url(#${clipId})`} />
              </svg>
            ) : <img src={asset(fullBody.path)} alt={fullBody.alt} width="900" height="1350" fetchPriority="high" />}
          </m.button>
          <m.ul className="hero-portrait-labels" style={reduced ? undefined : { x: counterX, y: counterY }}>
            <li className="hero-portrait-label meta"><BrandIcon name="react" size={14} /> React</li>
            <li className="hero-portrait-label meta"><BrandIcon name="flutter" size={14} /> Flutter</li>
            <li className="hero-portrait-label meta"><GraduationCap size={14} aria-hidden="true" /> {portfolio.education.status}</li>
            <li className="hero-portrait-label meta"><Award size={14} aria-hidden="true" /> Dean’s List</li>
          </m.ul>
        </m.figure>
    </div>
  </section>
}
