import { useId, useRef, useState } from 'react'
import { ArrowUpRight, Award, Code2, GraduationCap, Laptop, Mail, MapPin, RotateCw } from 'lucide-react'
import { m, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { asset, portfolio } from '../data/portfolio'
import { BrandIcon } from './BrandIcon'
import { CVLink } from './Editorial'

const socialIcons: Record<string, string> = { GitHub: 'github', LinkedIn: 'linkedin', Facebook: 'facebook' }
const badgeStack = [['react', 'React'], ['flutter', 'Flutter'], ['dart', 'Dart'], ['firebase', 'Firebase']]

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
  const reflectionX = useTransform(tiltY, [-7, 7], ['-18%', '18%'])
  const reflectionY = useTransform(tiltX, [-5, 5], ['8%', '-8%'])
  const reflectionOpacity = useSpring(reflect, { stiffness: 180, damping: 25 })
  const reflectionStyle = { x: reflectionX, y: reflectionY, opacity: reflectionOpacity }
  const badgeId = useId()
  const clipId = useId()
  const { cutout, fullBody } = portfolio.portraits
  const resetTilt = () => { pitch.set(0); yaw.set(0); reflect.set(0) }

  return <div className="profile-badge">
    <span className="badge-strap" aria-hidden="true"><i /></span>
    <button type="button" className="badge-flip-button" aria-controls={badgeId} onClick={() => {
      resetTilt()
      setFlipped(value => !value)
    }}>
      <RotateCw size={16} aria-hidden="true" /> {flipped ? 'Show developer ID' : 'Flip for contact'}
    </button>
    <div ref={scene} className="badge-scene" id={badgeId} data-visible={inView} data-floating={inView && !flipped} onPointerLeave={resetTilt} onPointerMove={event => {
      if (reduced || event.pointerType !== 'mouse') return
      const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
      yaw.set(((event.clientX - left) / width - 0.5) * 14)
      pitch.set(-((event.clientY - top) / height - 0.5) * 10)
      reflect.set(1)
    }}>
      <m.div className="badge-tilt" style={reduced ? undefined : { rotateX: tiltX, rotateY: tiltY }}>
        <div className="badge-flipper" data-flipped={flipped}>
          <div className="badge-face badge-front" inert={flipped} aria-hidden={flipped}>
            <div className="badge-face-header">
              <strong className="badge-monogram">{portfolio.monogram}<span>.</span></strong>
              <span className="meta">Developer ID</span>
            </div>
            <div className="badge-visual">
              <div className="badge-portrait">
                <span className="badge-watermark display" aria-hidden="true">{portfolio.monogram}.</span>
                {cutout.crop ? (
                  <svg viewBox="178 106 671 555" role="img" aria-label={cutout.alt}>
                    <defs><clipPath id={clipId}><path d={cutout.crop.outline} /></clipPath></defs>
                    <path d={cutout.crop.outline} fill="#888" stroke="#c4c4c4" strokeWidth="5" strokeLinejoin="round" />
                    <image href={asset(cutout.path)} width="1024" height="1536" clipPath={`url(#${clipId})`} />
                  </svg>
                ) : <img src={asset(fullBody.path)} alt={fullBody.alt} width="900" height="1350" loading="lazy" />}
              </div>
              <ul className="badge-tags" aria-label="Profile highlights">
                <li className="badge-tag meta"><GraduationCap size={13} aria-hidden="true" /> BSIT student</li>
                <li className="badge-tag meta"><Laptop size={13} aria-hidden="true" /> Web &amp; mobile</li>
                <li className="badge-tag meta"><Code2 size={13} aria-hidden="true" /> Open to OJT / Internship</li>
              </ul>
            </div>
            <div className="badge-profile">
              <div className="badge-identity">
                <div><p className="meta">{portfolio.masthead}</p><p className="display badge-name">{portfolio.name}</p></div>
                <span className="badge-chip" aria-hidden="true" />
              </div>
              <ul className="badge-stack" aria-label="Technology stack">
                {badgeStack.map(([icon, label]) => <li key={icon} title={label} data-brand={icon}>
                  <BrandIcon name={icon} size={20} /><span className="sr-only">{label}</span>
                </li>)}
              </ul>
              <dl className="badge-details">
                <div><dt className="meta">Location</dt><dd>{portfolio.location}</dd></div>
                <div><dt className="meta">School</dt><dd>{portfolio.education.university}</dd></div>
                <div><dt className="meta">Degree</dt><dd>BS Information Technology</dd></div>
                <div><dt className="meta">Status</dt><dd>{portfolio.education.status}</dd></div>
              </dl>
            </div>
            <span className="badge-sheen" aria-hidden="true">
              {!reduced && <m.span className="badge-reflection" style={reflectionStyle} />}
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
              {!reduced && <m.span className="badge-reflection" style={reflectionStyle} />}
            </span>
            <BadgeEdge />
          </div>
        </div>
      </m.div>
    </div>
  </div>
}
