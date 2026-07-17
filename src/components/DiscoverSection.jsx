import { useEffect, useRef } from 'react'
import CartoonGlobe from './CartoonGlobe'
import './DiscoverSection.css'

// Globe travel path: starts where the old video circle sat (top-left,
// peeking in), ends centered — shifted down from dead-center so it clears
// the (three-line) "Discover" headline above it. Scale overshoots to 100%
// bigger at the midpoint, then settles back to 50% bigger.
const GLOBE_START = { leftPct: 0, topPct: 0, txPct: -38, tyPct: -42, scale: 1 }
const GLOBE_END = { leftPct: 50, topPct: 52, txPct: -50, tyPct: -50, scale: 1.5 }
const GLOBE_PEAK_SCALE = 2
const GLOBE_PEAK_AT = 0.5

// Below this width the headlines stack in normal document flow (see the
// mobile media query in DiscoverSection.css) instead of being pinned to
// absolute corners, so the animated transform is skipped there.
const MOBILE_BREAKPOINT = '(max-width: 720px)'

// "Discover / the good / side of" — the rendered reveal (see RevealLines).
const DISCOVER_LINES = ['Discover', 'the good', 'side of']

// The whole section is one continuous scroll-scrubbed sequence: as the
// section's own height (100vh) scrolls past the viewport, an overall
// progress P (0→1) is split into two back-to-back windows —
//   0%  → 25%  P : globe grows/moves into place
//   25% → 50%  P : headline letters reveal, then "Produce" slides in
//                  (its own sub-split lives in DiscoverSection.css)
// The remaining 50%→100% is deliberately idle scroll room after everything
// has landed, before the next section arrives.
const GLOBE_SCROLL_FRACTION = 0.25
const TEXT_SCROLL_FRACTION = 0.25

// How early (in viewport-heights) the sequence starts, before the section
// has fully scrolled up to completely fill the screen. 0 = doesn't start
// until the section's top edge reaches the very top of the viewport (i.e.
// the section is 100% on screen already) — raise this to start sooner,
// while the section is still scrolling into view. 1 = starts the instant
// the section's top edge appears at the bottom of the viewport.
const SCROLL_LEAD_VH = 0.6

// Stretches the scroll distance the 0→1 progress is measured over, as a
// multiple of the section's own (unchanged, 100vh) height — so the sequence
// takes more physical scrolling to play out, without the section itself
// getting any taller. 1 = one section-height of scroll for the whole thing
// (the old behaviour); raise it to slow the animation down further.
const SCROLL_RANGE_MULTIPLIER = 1.8

function lerp(a, b, t) {
  return a + (b - a) * t
}

// Ease-in-out (cubic): slow start, quick middle, slow settle.
function easeInOut(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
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
  const produceRef = useRef(null)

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

  // "Produce" is scroll-scrubbed via --text-p (below), but that's purely a
  // function of the section's scroll position — it doesn't know whether
  // "Produce" itself has actually scrolled into view yet. Gate it on real
  // visibility too (see ".discover.produce-visible" in DiscoverSection.css)
  // so slowing the sequence down (SCROLL_RANGE_MULTIPLIER) can never make it
  // play before you can actually see it.
  useEffect(() => {
    const section = ref.current
    const produceEl = produceRef.current
    if (!section || !produceEl) return undefined

    if (typeof IntersectionObserver === 'undefined') {
      section.classList.add('produce-visible')
      return undefined
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            section.classList.add('produce-visible')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.1 },
    )
    io.observe(produceEl)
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

    // On mobile / reduced motion there's no scroll-through to scrub against
    // (mobile stacks everything in normal flow), so just snap to the fully
    // revealed end state.
    if (isMobile || reduceMotion) {
      place(1)
      section.style.setProperty('--text-p', 1)
      return undefined
    }

    place(0)
    section.style.setProperty('--text-p', 0)

    // Single scroll-through progress for the whole section: 0 when the
    // section's top edge is at the viewport top (i.e. it just fills the
    // screen), 1 once it's scrolled a further full section-height past that
    // — so the entire globe → text sequence plays out over exactly one
    // section-height of scrolling.
    let raf = 0
    const update = () => {
      raf = 0
      const rect = section.getBoundingClientRect()
      const lead = SCROLL_LEAD_VH * (window.innerHeight || rect.height)
      const range = rect.height * SCROLL_RANGE_MULTIPLIER
      const p = Math.min(Math.max((lead - rect.top) / range, 0), 1)

      const globeP = Math.min(Math.max(p / GLOBE_SCROLL_FRACTION, 0), 1)
      place(easeInOut(globeP))

      const textP = Math.min(Math.max((p - GLOBE_SCROLL_FRACTION) / TEXT_SCROLL_FRACTION, 0), 1)
      section.style.setProperty('--text-p', textP.toFixed(4))
    }
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section id="about" className="discover" ref={ref}>
      <div className="discover__globe" ref={globeRef}>
        <CartoonGlobe />
      </div>

      {/* "Discover / the good / side of" — top left, letter-reveal */}
      <h2 className="discover__headline discover__headline--top-left">
        <RevealLines lines={DISCOVER_LINES} startIndex={0} />
      </h2>

      {/* "Produce" — bottom right, slides in from off-screen instead */}
      <h2 className="discover__headline discover__headline--bottom-right" ref={produceRef}>
        <span className="discover__produce">Produce</span>
      </h2>
    </section>
  )
}
