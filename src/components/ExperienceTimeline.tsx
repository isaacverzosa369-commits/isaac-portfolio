import { useLayoutEffect, useRef, useState } from 'react'
import { m, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { Briefcase, GraduationCap } from 'lucide-react'
import { portfolio } from '../data/portfolio'

const revealEase = [0.22, 1, 0.36, 1] as const

const entryVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11 } },
}

const detailVariants = {
  hidden: { opacity: 0, transform: 'translateY(8px)' },
  visible: { opacity: 1, transform: 'translateY(0px)', transition: { duration: 0.35, ease: revealEase } },
}

export function ExperienceTimeline() {
  const { education, experienceTimeline } = portfolio
  const reducedMotion = useReducedMotion()
  const timeline = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: timeline, offset: ['start 88%', 'end 78%'] })
  const lightProgress = useSpring(scrollYProgress, { stiffness: 240, damping: 30 })
  const trackHeight = useMotionValue(0)
  const lightPosition = useTransform(() => Math.min(1, Math.max(0, lightProgress.get())) * trackHeight.get())
  const lightOpacity = useTransform(lightProgress, [0, 0.008, 0.98, 1], [0, 1, 1, 0])

  const milestones = useRef<number[]>([])
  const [reached, setReached] = useState(0)

  const lastReached = useRef(0)

  const updateReached = (value: number) => {
    const count = milestones.current.filter(stop => stop <= value).length
    if (count !== lastReached.current) {
      lastReached.current = count
      setReached(count)
    }
  }

  useMotionValueEvent(lightProgress, 'change', updateReached)

  useLayoutEffect(() => {
    const track = timeline.current
    if (!track) return
    const measure = () => {
      const { top, height } = track.getBoundingClientRect()
      if (!height) return
      trackHeight.set(height)
      milestones.current = Array.from(track.querySelectorAll('li'), entry =>
        (entry.getBoundingClientRect().top - top + 9) / height
      )
      updateReached(lightProgress.get())
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    track.querySelectorAll('li').forEach(entry => observer.observe(entry))
    return () => observer.disconnect()
  }, [lightProgress, trackHeight])

  const revealEntry = (index: number) => ({
    variants: reducedMotion ? undefined : entryVariants,
    initial: reducedMotion ? false as const : 'hidden',
    animate: reducedMotion ? undefined : index < reached ? 'visible' : 'hidden',
  })

  return <div className="experience-timeline" ref={timeline}>
    <div className="experience-light-track" aria-hidden="true">
      <m.span className="experience-light-fill" style={{ scaleY: lightProgress }} />
      <m.span className="experience-light-tip" style={{ y: lightPosition, opacity: lightOpacity }} />
    </div>
    <h4 className="experience-group meta">Experience</h4>
    <ol className="experience-list" role="list">
      {experienceTimeline.map(({ year, title, description }, index) => (
        <li key={title}>
          <m.div className="experience-entry" {...revealEntry(index)}>
            <m.div className="experience-date meta" variants={detailVariants}>
              <Briefcase size={14} aria-hidden="true" />
              <time dateTime={String(year)}>{year}</time>
            </m.div>
            <m.h5 variants={detailVariants}>{title}</m.h5>
            <m.p variants={detailVariants}>{description}</m.p>
          </m.div>
        </li>
      ))}
    </ol>
    <h4 className="experience-group meta">Education</h4>
    <ol className="experience-list" role="list">
      <li data-side={experienceTimeline.length % 2 === 0 ? 'left' : 'right'}>
        <m.div className="experience-entry" {...revealEntry(experienceTimeline.length)}>
          <m.div className="experience-date meta" variants={detailVariants}>
            <GraduationCap size={16} aria-hidden="true" />
            <span>{education.status}</span>
          </m.div>
          <m.h5 variants={detailVariants}>{education.degree}</m.h5>
          <m.p variants={detailVariants}>{education.university}</m.p>
        </m.div>
      </li>
    </ol>
  </div>
}
