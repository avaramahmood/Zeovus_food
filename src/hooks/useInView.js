import { useEffect, useRef, useState } from 'react'

// Shared "reveal once" observer: mirrors the repeated IntersectionObserver
// pattern used across DiscoverSection / TraitCards / CertMarquee (observe,
// flip a flag the first time the element intersects, then unobserve).
export function useInView({ threshold = 0.15 } = {}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setIsVisible(true)
      return undefined
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            io.unobserve(entry.target)
          }
        })
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])

  return { ref, isVisible }
}
