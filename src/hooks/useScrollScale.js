import { useEffect, useRef, useState } from 'react'

/**
 * The Apple product-page move: an image sits still while the page moves,
 * easing down in scale and lifting slightly as it leaves the viewport.
 * Scroll-linked, rAF-throttled, and inert under reduced motion.
 */
export default function useScrollScale({ from = 1.06, to = 1 } = {}) {
  const ref = useRef(null)
  const [style, setStyle] = useState({ transform: `scale(${from})` })

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStyle({ transform: 'none' })
      return
    }

    let frame = 0
    const update = () => {
      frame = 0
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 1
      // 0 when the element sits at the bottom edge, 1 once it reaches the top
      const p = Math.min(Math.max(1 - (rect.top + rect.height * 0.35) / vh, 0), 1)
      const eased = p * p * (3 - 2 * p) // smoothstep
      const scale = from + (to - from) * eased
      setStyle({ transform: `scale(${scale.toFixed(4)})` })
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [from, to])

  return [ref, style]
}
