import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { MoonStar, Sun } from 'lucide-react'

type Theme = 'light' | 'dark'
const storageKey = 'portfolio-theme'
const preference = '(prefers-color-scheme: dark)'

function storedTheme(): Theme | undefined {
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    // Storage can be unavailable in a private or embedded browser session.
  }
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    'content', theme === 'dark' ? '#181818' : '#e8e8e8',
  )
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

  const choice = useRef<Theme | undefined>(undefined)
  const ripple = useRef<Animation | undefined>(undefined)
  const rippleFrame = useRef(0)
  const themeTransition = useRef<ViewTransition | undefined>(undefined)

  useEffect(() => {
    const media = matchMedia(preference)
    choice.current = storedTheme()

    function sync() {
      const next = choice.current ?? (media.matches ? 'dark' : 'light')
      applyTheme(next)
      setTheme(next)
    }

    function syncStorage(event: StorageEvent) {
      if (event.key !== null && event.key !== storageKey) return
      choice.current = storedTheme()
      sync()
    }

    function followSystem() {
      if (!choice.current) sync()
    }

    sync()
    media.addEventListener('change', followSystem)
    window.addEventListener('storage', syncStorage)
    return () => {
      cancelAnimationFrame(rippleFrame.current)
      ripple.current?.cancel()
      themeTransition.current?.skipTransition()
      media.removeEventListener('change', followSystem)
      window.removeEventListener('storage', syncStorage)
    }
  }, [])

  function playRipple(button: HTMLButtonElement) {
    ripple.current?.cancel()
    if (!Element.prototype.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const bounds = button.getBoundingClientRect()
    const x = bounds.left + bounds.width / 2
    const y = bounds.top + bounds.height / 2
    const wave = document.createElement('span')
    wave.className = 'theme-ripple'
    wave.setAttribute('aria-hidden', 'true')
    wave.style.left = `${x}px`
    wave.style.top = `${y}px`
    document.body.append(wave)

    const animation = wave.animate([
      { transform: 'scale(.09)', opacity: 0.85 },
      { transform: 'scale(1)', opacity: 0 },
    ], { duration: 360, easing: 'cubic-bezier(.22, 1, .36, 1)' })
    ripple.current = animation

    const finish = () => {
      wave.remove()
      if (ripple.current === animation) ripple.current = undefined
    }
    void animation.finished.then(finish, finish)
  }

  function toggleTheme(event: React.MouseEvent<HTMLButtonElement>) {
    const next = (choice.current ?? theme) === 'dark' ? 'light' : 'dark'
    choice.current = next
    const button = event.currentTarget
    cancelAnimationFrame(rippleFrame.current)
    themeTransition.current?.skipTransition()
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const root = document.documentElement
      const bounds = button.getBoundingClientRect()
      const x = bounds.left + bounds.width / 2
      const y = bounds.top + bounds.height / 2
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
      root.style.setProperty('--theme-reveal-x', `${x}px`)
      root.style.setProperty('--theme-reveal-y', `${y}px`)
      root.style.setProperty('--theme-reveal-radius', `${radius}px`)
      root.dataset.themeReveal = ''
      const transition = document.startViewTransition(() => {
        if (choice.current !== next) return
        flushSync(() => {
          applyTheme(next)
          setTheme(next)
        })
      })
      themeTransition.current = transition
      void transition.ready.catch(() => {})
      const cleanup = () => {
        if (themeTransition.current !== transition) return
        themeTransition.current = undefined
        delete root.dataset.themeReveal
        root.style.removeProperty('--theme-reveal-x')
        root.style.removeProperty('--theme-reveal-y')
        root.style.removeProperty('--theme-reveal-radius')
      }
      void transition.finished.then(cleanup, cleanup)
    } else {
      applyTheme(next)
      setTheme(next)
      rippleFrame.current = requestAnimationFrame(() => playRipple(button))
    }
    try {
      localStorage.setItem(storageKey, next)
    } catch {
      // The selected theme still applies for the current page.
    }
  }

  return <button type="button" className="theme-toggle" role="switch" aria-label="Dark mode"
    aria-checked={theme === 'dark'} title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
    onClick={toggleTheme}>
    <span className="theme-track" aria-hidden="true">
      <span className="theme-thumb">
        <MoonStar className="theme-moon" size={12} strokeWidth={2.2} />
        <Sun className="theme-sun" size={12} strokeWidth={2.2} />
      </span>
    </span>
  </button>
}
