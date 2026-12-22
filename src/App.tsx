import Cursor from './components/Cursor'
import DotField from './components/DotField'
import { ScrollProgress } from './components/ScrollProgress'
import { useEffect } from 'react'
import { LazyMotion, MotionConfig, domAnimation, useReducedMotion } from 'motion/react'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Home } from './sections/Home'
import { Projects } from './sections/Projects'
import { About } from './sections/About'
import { Skills } from './sections/Skills'
import { Contact } from './sections/Contact'

import './portfolio.css'

export default function App() {
  const reduced = useReducedMotion()

  useEffect(() => {
    const anchor = window.location.hash.slice(1)
    if (anchor && anchor !== 'home') {
      document.getElementById(anchor)?.scrollIntoView({ behavior: 'instant' })
    }
  }, [])

  useEffect(() => {
    if (reduced || !matchMedia('(hover: hover) and (pointer: fine)').matches) return
    let stop: (() => void) | undefined
    let cancelled = false
    void import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return
      const lenis = new Lenis({ autoRaf: true, lerp: 0.1, anchors: { offset: -76 }, smoothWheel: true })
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
      <DotField />
      <Cursor />
      {!reduced && <ScrollProgress />}
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Home />
        <Projects />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </LazyMotion>
  </MotionConfig>
}
