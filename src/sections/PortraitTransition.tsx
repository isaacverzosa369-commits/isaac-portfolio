import { useRef } from 'react'
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react'

export function PortraitTransition() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], [22, -22])
  return <div className="portrait-transition" ref={ref} aria-hidden="true">
    <div className="torn-paper">
      <m.span className="display transition-type" style={reduced ? undefined : { x }}>DESIGNER / DEVELOPER</m.span>
    </div>
  </div>
}
