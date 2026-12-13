import { useEffect, useRef, useState } from 'react'

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/** Animate a number to `target` over `duration`; jumps under reduced motion. */
export default function useCountUp(target, duration = 600) {
  const [value, setValue] = useState(() =>
    prefersReducedMotion() ? Math.round(target) : 0,
  )
  const fromRef = useRef(prefersReducedMotion() ? Math.round(target) : 0)
  const frameRef = useRef(0)

  useEffect(() => {
    const end = Math.round(target)

    if (prefersReducedMotion()) {
      fromRef.current = end
      return undefined
    }

    const from = fromRef.current
    const start = performance.now()

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const next = Math.round(from + (end - from) * eased)
      fromRef.current = next
      setValue(next)

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick)
      }
    }

    frameRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameRef.current)
  }, [target, duration])

  return prefersReducedMotion() ? Math.round(target) : value
}
