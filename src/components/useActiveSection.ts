import { useEffect, useState } from 'react'

// Re-measure when the page layout changes, keeping scroll events free of element reads.
export function useActiveSection(ids: readonly string[], threshold: number) {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const targets = ids.map(id => {
      const node = document.getElementById(id)
      return node?.closest('.intro-travel') ?? node
    })
    let starts: number[] = []
    let current = -1
    function update() {
      const y = window.scrollY
      let index = starts.length - 1
      while (index > 0 && starts[index] > y) index--
      if (index !== current) {
        current = index
        setActive(index)
      }
    }
    function measure() {
      const offset = window.scrollY - window.innerHeight * threshold
      starts = targets.map(node => node ? node.getBoundingClientRect().top + offset : Infinity)
      update()
    }
    const observer = new ResizeObserver(measure)
    document.querySelectorAll('main > *, #experience, #certificates').forEach(node => observer.observe(node))
    measure()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', measure)
    }
  }, [ids, threshold])
  return active
}
