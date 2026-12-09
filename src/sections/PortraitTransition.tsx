import { useRef } from 'react'
import { m, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { asset, portfolio } from '../data/portfolio'

export function PortraitTransition() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const nearPortrait = useInView(ref, { margin: '450px 0px', once: true })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], [55, -55])
  const y = useTransform(scrollYProgress, [0, 1], [18, -18])
  const portrait = portfolio.portraits.cutout
  return <figure className="portrait-transition" ref={ref}>
    <div className="torn-paper" aria-hidden="true">
      <m.span className="display transition-type" style={reduced ? undefined : { x }}>DESIGNER / DEVELOPER</m.span>
    </div>
    <m.div className="transition-portrait" style={reduced ? undefined : { y }}>
      {portrait.crop
        ? <svg viewBox={portrait.crop.viewBox} role="img" aria-label={portrait.alt}>
          <defs><clipPath id="transition-photo-cut"><path d={portrait.crop.outline} /></clipPath></defs>
          {nearPortrait && <>
            <path d={portrait.crop.outline} fill="#ff2424" stroke="#ff2424" strokeWidth="26" strokeLinejoin="round" />
            <image href={asset(portrait.path)} width="1024" height="1536" clipPath="url(#transition-photo-cut)" />
          </>}
        </svg>
        : <img src={asset(portrait.path)} alt={portrait.alt} width="270" height="295" loading="lazy" decoding="async" />}
    </m.div>
    {portrait.placeholder && <figcaption className="meta">Cutout portrait placeholder</figcaption>}
  </figure>
}
