import { useEffect, useRef } from 'react'
import CartoonGlobe from './CartoonGlobe'
import './DiscoverSection.css'

// Globe travel path as the section scrolls: starts where the old video
// circle sat (top-left, peeking in), ends centered — shifted down from
// dead-center so it clears the (now three-line) "Discover" headline above
// it. Scale overshoots to 100% bigger at the midpoint, then settles back
// to 50% bigger.
const GLOBE_START = { leftPct: 0, topPct: 0, txPct: -38, tyPct: -42, scale: 1 }
const GLOBE_END = { leftPct: 50, topPct: 62, txPct: -50, tyPct: -50, scale: 1.5 }
const GLOBE_PEAK_SCALE = 2
const GLOBE_PEAK_AT = 0.5

// Below this width the headlines stack in normal document flow (see the
// mobile media query in DiscoverSection.css) instead of being pinned to
// absolute corners, so the scroll-driven transform is skipped there.
const MOBILE_BREAKPOINT = '(max-width: 720px)'

// Progress hits 1 (fully settled) at this fraction of the section's
// available scroll range. 1 = uses every bit of scroll room the section
// has, so the grow/move reads as slowly as possible without making the
// section itself any taller.
const SCROLL_END_FRACTION = 1

function lerp(a, b, t) {
  return a + (b - a) * t
}

// Letter-by-letter reveal: each word's letters slide up sequentially from
// behind an overflow-hidden mask, staggered by a running index.
function RevealLines({ lines, startIndex = 0, big = false }) {
  let idx = startIndex
  return (
    <>
      {lines.map((text, li) => {
        const words = text.split(' ')
        return (
          <span className={`rl-line ${big ? 'rl-line--big' : ''}`} key={li}>
            {words.map((word, wi) => (
              <span className="rl-word" key={wi}>
                {[...word].map((ch) => {
                  const el = (
                    <span className="rl-letter" style={{ '--li': idx }} key={idx}>
                      {ch}
                    </span>
                  )
                  idx += 1
                  return el
                })}
              </span>
            ))}
          </span>
        )
      })}
    </>
  )
}

export default function DiscoverSection() {
  const ref = useRef(null)
  const globeRef = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible')
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add('is-visible')
            io.unobserve(e.target)
          }
        })
      },
      // Expand the trigger zone below the viewport so the reveal fires
      // while the section is still approaching, not once it's already
      // on screen.
      { threshold: 0, rootMargin: '0px 0px 0px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const section = ref.current
    const globeEl = globeRef.current
    if (!section || !globeEl) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isMobile = window.matchMedia(MOBILE_BREAKPOINT).matches

    const place = (progress) => {
      const left = lerp(GLOBE_START.leftPct, GLOBE_END.leftPct, progress)
      const top = lerp(GLOBE_START.topPct, GLOBE_END.topPct, progress)
      const tx = lerp(GLOBE_START.txPct, GLOBE_END.txPct, progress)
      const ty = lerp(GLOBE_START.tyPct, GLOBE_END.tyPct, progress)
      const scale =
        progress <= GLOBE_PEAK_AT
          ? lerp(GLOBE_START.scale, GLOBE_PEAK_SCALE, progress / GLOBE_PEAK_AT)
          : lerp(GLOBE_PEAK_SCALE, GLOBE_END.scale, (progress - GLOBE_PEAK_AT) / (1 - GLOBE_PEAK_AT))
      globeEl.style.left = `${left}%`
      globeEl.style.top = `${top}%`
      globeEl.style.transform = `translate(${tx}%, ${ty}%) scale(${scale})`
    }

    // Text reveals wait for the globe's grow/move animation to finish (see
    // the ".globe-done" trigger in DiscoverSection.css) — with no
    // scroll-driven globe animation on mobile or under reduced motion,
    // there's nothing to wait for, so unlock the text immediately.
    if (isMobile) {
      section.classList.add('globe-done')
      return undefined
    }

    if (reduceMotion) {
      place(0)
      section.classList.add('globe-done')
      return undefined
    }

    let ticking = false
    let settled = false
    const apply = () => {
      ticking = false
      const rect = section.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      const raw = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0
      const progress = Math.min(1, raw / SCROLL_END_FRACTION)
      place(progress)
      if (progress >= 1 && !settled) {
        settled = true
        section.classList.add('globe-done')
      }
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(apply)
      }
    }

    apply()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section id="about" className="discover" ref={ref}>
      <div className="discover__globe" ref={globeRef}>
        <CartoonGlobe />
      </div>

      {/* "Discover / the good / side of" — top left, letter-reveal */}
      <h2 className="discover__headline discover__headline--top-left">
        <RevealLines lines={['Discover', 'the good', 'side of']} startIndex={0} />
      </h2>

      {/* "Produce" — bottom right, slides in from off-screen instead */}
      <h2 className="discover__headline discover__headline--bottom-right">
        <span className="discover__produce">Produce</span>
      </h2>
    </section>
  )
}
