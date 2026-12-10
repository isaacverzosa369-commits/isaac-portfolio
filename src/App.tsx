import { useEffect, useState } from 'react'
import { LazyMotion, MotionConfig, domAnimation, useReducedMotion } from 'motion/react'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Home } from './sections/Home'
import { Projects } from './sections/Projects'
import { About } from './sections/About'
import { PortraitTransition } from './sections/PortraitTransition'
import { Skills } from './sections/Skills'
import { Contact } from './sections/Contact'

export default function App() {
  const reduced = useReducedMotion()
  const [entered, setEntered] = useState(() => !document.querySelector('#portfolio-cover[open]'))

  useEffect(() => {
    const anchor = window.location.hash.slice(1)
    if (anchor && anchor !== 'home') {
      document.getElementById(anchor)?.scrollIntoView({ behavior: 'instant' })
    }

    const cover = document.querySelector<HTMLDialogElement>('#portfolio-cover[open]')
    const enterButton = cover?.querySelector<HTMLButtonElement>('.cover-enter')
    if (!cover || !enterButton) return
    const curtain = cover
    const button = enterButton
    let closeTimer: number | undefined

    function closeCover() {
      window.clearTimeout(closeTimer)
      curtain.close()
      document.getElementById('root')?.removeAttribute('inert')
      document.getElementById('home-title')?.focus({ preventScroll: true })
    }

    function enter() {
      if (curtain.hasAttribute('data-entered')) return
      const masthead = document.getElementById('home-title')
      if (masthead) {
        const { top, height } = masthead.getBoundingClientRect()
        const seam = Math.max(0, Math.min(window.innerHeight, top + height / 2))
        curtain.style.setProperty('--cover-seam', `${seam}px`)
      }
      curtain.dataset.entered = ''
      setEntered(true)
      try {
        sessionStorage.setItem('portfolio-entered', 'true')
      } catch {
        // Entering still works when storage is unavailable.
      }
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) closeCover()
      else closeTimer = window.setTimeout(closeCover, 330)
    }

    function onSplitEnd(event: TransitionEvent) {
      if (event.target === curtain && event.pseudoElement === '::before' && event.propertyName === 'transform') {
        closeCover()
      }
    }

    function onCancel(event: Event) {
      event.preventDefault()
      enter()
    }

    button.addEventListener('click', enter)
    curtain.addEventListener('cancel', onCancel)
    curtain.addEventListener('transitionend', onSplitEnd)
    button.disabled = false
    button.focus({ preventScroll: true })
    return () => {
      window.clearTimeout(closeTimer)
      button.removeEventListener('click', enter)
      curtain.removeEventListener('cancel', onCancel)
      curtain.removeEventListener('transitionend', onSplitEnd)
    }
  }, [])

  useEffect(() => {
    if (reduced || !matchMedia('(hover: hover) and (pointer: fine)').matches) return
    let stop: (() => void) | undefined
    let cancelled = false
    void import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return
      const lenis = new Lenis({ autoRaf: true, anchors: { offset: -76 }, smoothWheel: true })
      stop = () => lenis.destroy()
    }).catch(() => {
      // Native scrolling is already available if the enhancement fails to load.
    })
    return () => {
      cancelled = true
      stop?.()
    }
  }, [reduced])

  return <MotionConfig reducedMotion="user">
    <LazyMotion features={domAnimation} strict>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Home entered={entered} />
        <Projects />
        <About />
        <PortraitTransition />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </LazyMotion>
  </MotionConfig>
}
