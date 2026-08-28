import { useEffect, useRef, useState } from 'react'

/**
 * Apple-style entrance: the element fades and rises once, when it first
 * enters the viewport. `delay` staggers siblings so a row arrives in
 * sequence rather than all at once.
 *
 * Falls back to "already visible" when the viewer prefers reduced motion.
 */
export default function useReveal(delay = 0) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!el || reduced || !('IntersectionObserver' in window)) {
      setShown(true)
      return
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 }
    )

    io.observe(el)
    return () => io.disconnect()
  }, [])

  const style = delay ? { transitionDelay: `${delay}ms` } : undefined
  return [ref, shown, style]
}
