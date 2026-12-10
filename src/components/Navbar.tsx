import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { portfolio, sections } from '../data/portfolio'
import { ThemeToggle } from './ThemeToggle'

const sectionsFromBottom = [...sections].reverse()
const movingItems = '.monogram, .nav-links a, .theme-toggle, .nav-toggle'

export function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [compact, setCompact] = useState(() => window.scrollY > 80)
  const header = useRef<HTMLElement>(null)
  const compactState = useRef(compact)
  const positions = useRef(new Map<HTMLElement, DOMRect>())
  const animations = useRef<Animation[]>([])

  useLayoutEffect(() => {
    for (const animation of animations.current) animation.cancel()
    const moves = [...positions.current].map(([element, before]) => ({
      element, before, after: element.getBoundingClientRect(),
    }))
    positions.current.clear()
    animations.current = moves.flatMap(({ element, before, after }) => {
      if (!before.width || !after.width) return []
      const x = before.left + before.width / 2 - after.left - after.width / 2
      const y = before.top + before.height / 2 - after.top - after.height / 2
      if (Math.abs(x) + Math.abs(y) < 1) return []
      return [element.animate(
        [{ transform: `translate(${x}px, ${y}px)` }, { transform: 'translate(0, 0)' }],
        { duration: 260, easing: 'cubic-bezier(.22, 1, .36, 1)' },
      )]
    })
  }, [compact])

  useEffect(() => {
    const update = () => {
      const nextCompact = window.scrollY > (compactState.current ? 64 : 88)
      if (nextCompact !== compactState.current) {
        if (header.current && typeof Element.prototype.animate === 'function' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
          positions.current = new Map([...header.current.querySelectorAll<HTMLElement>(movingItems)]
            .map(element => [element, element.getBoundingClientRect()]))
        }
        compactState.current = nextCompact
        setCompact(nextCompact)
      }
      const current = sectionsFromBottom.find(section => {
        const target = document.getElementById(section.toLowerCase())
        return target && target.getBoundingClientRect().top <= window.innerHeight * 0.37
      })
      setActive(current?.toLowerCase() ?? 'home')
    }
    const schedule = () => {
      cancelAnimationFrame(frame)
      for (const animation of animations.current) animation.cancel()
      frame = requestAnimationFrame(update)
    }
    let frame = requestAnimationFrame(update)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return <header ref={header} className="site-header" data-compact={compact}>
    <div className="wrap nav-inner">
      <a className="monogram" href="#home" aria-label={`${portfolio.name} home`} onClick={() => setOpen(false)}>
        {portfolio.monogram}<span>.</span>
      </a>
      <nav id="site-nav" className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Primary"
        onKeyDown={event => {
          if (event.key === 'Escape' && open) {
            setOpen(false)
            document.querySelector<HTMLButtonElement>('.nav-toggle')?.focus()
          }
        }}>
        {sections.map(section => {
          const id = section.toLowerCase()
          return <a key={id} href={`#${id}`} className={id === 'contact' ? 'nav-contact' : undefined}
            aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>
            {id === 'contact' && compact
              ? <>Let’s talk <span className="nav-contact-icon"><ArrowUpRight size={15} aria-hidden="true" /></span></>
              : section}
          </a>
        })}
      </nav>
      <div className="nav-controls">
        <ThemeToggle />
        <button className="nav-toggle" type="button" aria-expanded={open} aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </div>
  </header>
}
