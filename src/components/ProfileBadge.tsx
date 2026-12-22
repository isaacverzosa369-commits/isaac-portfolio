import { useEffect, useId, useRef, useState, type PointerEvent } from 'react'
import { ArrowUpRight, Award, GraduationCap, Mail, MapPin, RotateCw } from 'lucide-react'
import { m, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { asset, portfolio } from '../data/portfolio'
import { BrandIcon } from './BrandIcon'
import { CVLink } from './Editorial'

const socialIcons: Record<string, string> = { GitHub: 'github', LinkedIn: 'linkedin', Facebook: 'facebook' }

function BadgeEdge() {
  return <svg className="badge-edge" aria-hidden="true">
    <g fill="none">
      <rect className="badge-edge-tail" pathLength="100" />
      <rect className="badge-edge-glow" pathLength="100" />
      <rect className="badge-edge-spark" pathLength="100" />
    </g>
  </svg>
}

export function ProfileBadge() {
  const [flipped, setFlipped] = useState(false)
  const scene = useRef<HTMLDivElement>(null)
  const inView = useInView(scene)
  const reduced = useReducedMotion()
  const pitch = useMotionValue(0)
  const yaw = useMotionValue(0)
  const reflect = useMotionValue(0)
  const tiltX = useSpring(pitch, { stiffness: 170, damping: 24 })
  const tiltY = useSpring(yaw, { stiffness: 170, damping: 24 })
  const reflectionX = useTransform(tiltY, [-7, 7], ['12%', '-12%'])
  const reflectionY = useTransform(tiltX, [-5, 5], ['-8%', '8%'])
  const reflectionOpacity = useSpring(reflect, { stiffness: 180, damping: 25 })
  const reflection = !reduced && <span className="badge-reflection">
    <m.span style={{ x: reflectionX, y: reflectionY, opacity: reflectionOpacity }} />
  </span>
  const badgeId = useId()
  const clipId = useId()
  const { cutout, fullBody } = portfolio.portraits
  const releaseTimer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(releaseTimer.current), [])

  function resetTilt() {
    window.clearTimeout(releaseTimer.current)
    pitch.set(0)
    yaw.set(0)
    reflect.set(0)
  }

  function moveTilt(event: PointerEvent<HTMLDivElement>) {
    if (reduced || !event.isPrimary) return
    window.clearTimeout(releaseTimer.current)
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    const x = Math.max(0, Math.min(1, (event.clientX - left) / width))
    const y = Math.max(0, Math.min(1, (event.clientY - top) / height))
    yaw.set((x - .5) * 14)
    pitch.set((.5 - y) * 10)
    reflect.set(1)
  }

  return <div className="profile-badge">
    <button type="button" className="badge-flip-button" aria-controls={badgeId} onClick={() => {
      resetTilt()
      setFlipped(value => !value)
    }}>
      <RotateCw size={16} aria-hidden="true" /> {flipped ? 'Show developer ID' : 'Flip for contact'}
    </button>
    <div ref={scene} className="badge-scene" id={badgeId} data-visible={inView}
      onPointerDown={moveTilt} onPointerMove={moveTilt}
      onPointerCancel={resetTilt}
      onPointerLeave={event => { if (event.pointerType === 'mouse') resetTilt() }}
      onPointerUp={event => {
        if (event.pointerType !== 'mouse' && event.isPrimary) {
          releaseTimer.current = window.setTimeout(resetTilt, 450)
        }
      }}>
      <m.div className="badge-tilt" style={reduced ? undefined : { rotateX: tiltX, rotateY: tiltY }}>
        <div className="badge-flipper" data-flipped={flipped}>
          <div className="badge-face badge-front" inert={flipped} aria-hidden={flipped}>
            <div className="badge-face-header">
              <strong className="badge-monogram">{portfolio.monogram}.</strong>
              <span className="meta">Developer Pass</span>
            </div>
            <div className="badge-visual">
                {cutout.crop ? (
                  <svg viewBox="178 106 671 660" role="img" aria-label={cutout.alt}>
                    <defs><clipPath id={clipId}><path d={cutout.crop.outline} /></clipPath></defs>
                    <image href={asset(cutout.path)} width="1024" height="1536" clipPath={`url(#${clipId})`} />
                  </svg>
                ) : <img src={asset(fullBody.path)} alt={fullBody.alt} width="900" height="1350" loading="lazy" />}
            </div>
            <div className="badge-profile">
              <p className="badge-name">{portfolio.name}</p>
              <p>Web &amp; mobile developer</p>
            </div>
            <div className="pass-footer">
              <div><strong>{portfolio.education.university}</strong><small>{portfolio.location}</small></div>
              <span className="badge-id-stripes" aria-hidden="true" />
            </div>
            <span className="badge-sheen" aria-hidden="true">
              {reflection}
            </span>
            <BadgeEdge />
          </div>
          <div className="badge-face badge-back" inert={!flipped} aria-hidden={!flipped}>
            <div className="badge-back-header">
              <div className="badge-face-header">
                <strong className="badge-monogram">{portfolio.monogram}<span>.</span></strong>
                <span className="meta">Contact card</span>
              </div>
              <p className="display badge-back-title">Let’s work together.</p>
            </div>
            <div className="badge-contact">
              <ul className="badge-contact-list">
                {portfolio.contact.filter(({ href }) => href).map(({ label, href }) => (
                  <li key={label}><a href={href}>
                    <span className="badge-contact-icon" data-brand={socialIcons[label] ?? 'email'}>
                      {socialIcons[label] ? <BrandIcon name={socialIcons[label]} size={15} /> : <Mail size={15} aria-hidden="true" />}
                    </span>
                    <span>{label === 'Email' ? href.slice('mailto:'.length) : label}</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a></li>
                ))}
                <li><span><span className="badge-contact-icon" data-brand="location"><MapPin size={15} aria-hidden="true" /></span>{portfolio.location}</span></li>
              </ul>
              <CVLink />
              <div className="badge-credentials">
                <p className="meta">Credentials</p>
                <ul>
                  {portfolio.honors.map(honor => <li key={honor}><Award size={15} aria-hidden="true" />{honor}</li>)}
                  <li><GraduationCap size={15} aria-hidden="true" />{portfolio.education.degree}</li>
                </ul>
              </div>
              <div className="badge-contact-footer">
                <span className="badge-id-stripes" aria-hidden="true" />
                <span className="meta">{portfolio.monogram} · {portfolio.year}</span>
              </div>
            </div>
            <span className="badge-sheen" aria-hidden="true">
              {reflection}
            </span>
            <BadgeEdge />
          </div>
        </div>
      </m.div>
    </div>
  </div>
}
