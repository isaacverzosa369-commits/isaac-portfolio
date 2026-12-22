import { useActiveSection } from './useActiveSection'
import { useRef, useState, type ReactNode } from 'react'
import { m, useMotionValue, useSpring, useTransform, type MotionValue } from 'motion/react'
import { House, UserRound, Layers, IdCard, BriefcaseBusiness, Trophy, CodeXml, Mail, Volume2, VolumeX } from 'lucide-react'
import { playNavSound } from './navSound'

const destinations = [
  ['home', 'Home', House], ['intro', 'Introduction', UserRound], ['projects', 'Projects', Layers],
  ['about', 'About', IdCard], ['experience', 'Experience', BriefcaseBusiness],
  ['certificates', 'Certificates', Trophy], ['skills', 'Skills', CodeXml], ['contact', 'Contact', Mail],
] as const

const sectionIds = destinations.map(([id]) => id)

function MagneticItem({ mouseX, children }: { mouseX: MotionValue<number>; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const distance = useTransform(mouseX, x => {
    const bounds = ref.current?.getBoundingClientRect()
    return bounds ? x - bounds.left - bounds.width / 2 : Infinity
  })
  const size = useSpring(useTransform(distance, [-130, 0, 130], [44, 68, 44]), {
    stiffness: 320, damping: 24, mass: .4,
  })
  const scale = useTransform(size, [44, 68], [1, 1.35])
  return <m.div className="dock-item" ref={ref}>
    <m.div className="dock-target" style={{ scale }}>{children}</m.div>
  </m.div>
}

export function Dock() {
  const mouseX = useMotionValue(Infinity)
  const active = sectionIds[useActiveSection(sectionIds, .48)]
  const [muted, setMuted] = useState(false)
  return <nav className="dock" aria-label="Page shortcuts"
    onPointerMove={event => {
      if (event.pointerType !== 'mouse' || !matchMedia('(min-width: 760px) and (prefers-reduced-motion: no-preference)').matches) return
      const rect = event.currentTarget.getBoundingClientRect()
      mouseX.set(event.clientX)
      event.currentTarget.style.setProperty('--glint', 100 * (event.clientX - rect.left) / rect.width + '%')
    }}
    onPointerLeave={() => mouseX.set(Infinity)}>
    {destinations.map(([id, label, Icon]) => <MagneticItem key={id} mouseX={mouseX}><a href={'#' + id}
      aria-label={label} aria-current={active === id ? 'location' : undefined}
      onClick={() => playNavSound('open')}>
      <Icon aria-hidden="true" /><span>{label}</span>
    </a></MagneticItem>)}
    <MagneticItem mouseX={mouseX}><button type="button" aria-label="Site sounds" aria-pressed={!muted}
      onClick={() => {
        document.documentElement.toggleAttribute('data-muted', !muted)
        setMuted(!muted)
        if (muted) playNavSound('open')
      }}>
      {muted ? <VolumeX /> : <Volume2 />}<span>{muted ? 'Enable sound' : 'Mute sound'}</span>
    </button></MagneticItem>
  </nav>
}
