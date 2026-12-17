import { useEffect } from 'react'

/**
 * Reveal [data-reveal] elements once they are near the viewport. Checks on
 * scroll frames rather than with thresholds so a fast flick cannot scroll a
 * section past without revealing it. `has-js` keeps content visible when
 * scripts never run.
 */
export default function useReveal(key) {
  useEffect(() => {
    document.documentElement.classList.add('has-js')

    const pending = new Set(
      document.querySelectorAll('[data-reveal]:not([data-in])'),
    )
    let frame = 0

    function check() {
      frame = 0
      const limit = window.innerHeight * 0.92

      for (const element of pending) {
        const { top, bottom } = element.getBoundingClientRect()

        if (top < limit || bottom < 0) {
          element.dataset.in = 'true'
          pending.delete(element)
        }
      }

      if (pending.size === 0) stop()
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(check)
    }

    function stop() {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      mutations.disconnect()
    }

    // Catch reveal elements mounted later (new documents, rebuilt lists).
    const mutations = new MutationObserver(() => {
      for (const element of document.querySelectorAll(
        '[data-reveal]:not([data-in])',
      )) {
        pending.add(element)
      }
      schedule()
    })

    mutations.observe(document.body, { childList: true, subtree: true })
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })

    // Defer one frame so the hidden state paints before it transitions.
    schedule()

    return () => {
      stop()
      if (frame) cancelAnimationFrame(frame)
    }
  }, [key])
}
