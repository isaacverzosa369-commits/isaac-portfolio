import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { m, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { portfolio } from '../data/portfolio'

export function ExperienceTimeline() {
  const list = useRef<HTMLOListElement>(null)
  const rail = useRef<HTMLSpanElement>(null)
  const stops = useRef<number[]>([])
  const reachedCount = useRef(1)
  const [reached, setReached] = useState(1)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: rail, offset: ['start 62%', 'end 62%'] })

  const updateMarkers = useCallback((progress: number) => {
    const count = stops.current.filter(stop => stop <= progress).length
    if (count === reachedCount.current) return
    reachedCount.current = count
    setReached(count)
  }, [])

  useMotionValueEvent(scrollYProgress, 'change', updateMarkers)

  useLayoutEffect(() => {
    const rows = [...(list.current?.querySelectorAll('li') ?? [])]
    const track = rail.current
    if (!track || !list.current || !rows.length) return

    const measure = () => {
      const offsets = rows.map(row => row.offsetTop)
      const length = offsets[offsets.length - 1]
      track.style.height = `${length}px`
      stops.current = offsets.map(offset => length ? offset / length : 0)
      updateMarkers(scrollYProgress.get())
    }

    measure()
    const observer = new ResizeObserver(measure)
    for (const row of rows) observer.observe(row)
    return () => observer.disconnect()
  }, [scrollYProgress, updateMarkers])

  return <ol className="experience-list" ref={list}>
    {portfolio.experienceTimeline.map(({ year, title, description }, index) => (
      <li key={title} data-reached={Boolean(reduced || index < reached)}>
        {index === 0 && <span className="experience-rail" ref={rail} aria-hidden="true">
          <m.span className="experience-progress" style={{ scaleY: reduced ? 1 : scrollYProgress }} />
        </span>}
        <div className="experience-entry">
          <h4>{title}</h4>
          <time className="meta" dateTime={String(year)}>{year}</time>
        </div>
        <p>{description}</p>
      </li>
    ))}
  </ol>
}
