import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { portfolio, sections } from '../data/portfolio'
import { ThemeToggle } from './ThemeToggle'

const sectionsFromBottom = [...sections].reverse()

export function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const update = () => {
      const current = sectionsFromBottom.find(section => {
        const target = document.getElementById(section.toLowerCase())
        return target && target.getBoundingClientRect().top <= window.innerHeight * 0.37
      })
      setActive(current?.toLowerCase() ?? 'home')
    }
    const schedule = () => {
      cancelAnimationFrame(frame)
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

  return <header className="site-header">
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
          return <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}
            onClick={() => setOpen(false)}>{section}</a>
        })}
      </nav>
      <div className="nav-controls">
        <span className="nav-location meta">{portfolio.location}</span>
        <ThemeToggle />
        <button className="nav-toggle" type="button" aria-expanded={open} aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </div>
  </header>
}
