import { X } from 'lucide-react'
import { useActiveSection } from './useActiveSection'
﻿import { useEffect, useRef, useState } from 'react'
import { portfolio, sections } from '../data/portfolio'
import { BrandIcon } from './BrandIcon'
import { ThemeToggle } from './ThemeToggle'
import { playNavSound } from './navSound'
import './Navbar.css'

const socials = portfolio.contact.filter(link => link.href && ['LinkedIn', 'GitHub'].includes(link.label)).reverse()

const isDesktopMouse = (pointerType: string) => pointerType === 'mouse' && !window.matchMedia('(max-width: 640px)').matches

const sectionIds = sections.map(section => section.toLowerCase())

export function Navbar() {
  const active = useActiveSection(sectionIds, .37)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)

  const island = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    function dismiss(event: PointerEvent) {
      if (!island.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [open])

  function expand() {
    setOpen(true)
    playNavSound('open')
  }

  useEffect(() => {
    let previous = window.scrollY
    let distance = 0
    let frame = 0
    function update() {
      frame = 0
      const y = Math.max(0, window.scrollY)
      const delta = y - previous
      previous = y
      distance = distance * delta < 0 ? delta : distance + delta
      if (y < 80 || distance <= -4) setHidden(false)
      else if (distance >= 9) {
        setHidden(true)
        setOpen(false)
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return <header className="site-header" data-hidden={hidden}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
    onKeyDown={e => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        e.currentTarget.querySelector<HTMLButtonElement>('.monogram')?.focus()
      }
    }}>
    <div ref={island} className="nav-inner" data-open={open}
      onClick={event => {
        if (!open && event.target instanceof Element && !event.target.closest('a, button')) expand()
      }}
      onPointerOver={event => {
        if (!isDesktopMouse(event.pointerType)) return
        const target = event.target as Element
        if (!open && !target.closest('.nav-actions')) expand()
      }}
      onPointerLeave={event => {
        if (isDesktopMouse(event.pointerType) && !document.documentElement.hasAttribute('data-theme-reveal')) setOpen(false)
      }}>
      <button className="monogram" type="button" aria-expanded={open} aria-controls="site-nav"
        aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => open ? setOpen(false) : expand()}>
        <span>{portfolio.monogram}.</span>
        <X size={17} aria-hidden="true" />
      </button>
      <nav id="site-nav" className="nav-links" aria-label="Primary" inert={!open}>
        {sections.map((section, index) =>
          <a key={section} href={'#' + section.toLowerCase()} onClick={() => setOpen(false)}
            aria-current={active === index ? 'location' : undefined}>{section}</a>
        )}
      </nav>
      <div className="nav-actions">
        {socials.map(({ label, href }) =>
          <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
            <BrandIcon name={label.toLowerCase()} size={16} />
            <span className="nav-tip" aria-hidden="true">{portfolio.name} <span>{label}</span></span>
          </a>
        )}
        <ThemeToggle />
      </div>
    </div>
  </header>
}
