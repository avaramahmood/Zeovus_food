import { useEffect, useRef, useState } from 'react'
import '../styles/cursor.css'

// Ring grows over anything clickable.
const HOVER_SELECTOR =
  'a, button, input, select, textarea, [role="button"], .pill-btn, .btn, .info-card, .product-card, .cert-chip'

// Gets a localized cursor-tracking glow painted into its own background.
const SPOTLIGHT_SELECTOR = '.pill-btn, .btn, .info-card, .product-card, .cert-chip'

// Rings stay fixed brand colors regardless of background — only the dot's
// fill is computed (see contrastRgbFor below).
const SPOTLIGHT_TINT = '246 149 32' // --color-amber, as an "R G B" triplet

// How much of the remaining gap the dot closes each frame. Applied to the
// RING's position (not the raw mouse) — the ring tracks the pointer
// exactly, the dot only ever chases the ring.
const DOT_EASE = 0.18

const DOT_DARK_RGB = '28 20 18' // --color-espresso — shown on light/cream backgrounds
const DOT_LIGHT_RGB = '233 215 186' // --color-cream — shown on dark backgrounds

// Below this relative luminance a background counts as "dark enough" that
// the cream dot wins the contrast; above it, the dark dot wins. ~0.179 is
// the luminance where contrast-to-black and contrast-to-white are equal
// (derived from the WCAG contrast-ratio formula), not an eyeballed number.
const LUMINANCE_CROSSOVER = 0.179

function parseRgbString(str) {
  const m = str && str.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+))?\)/)
  if (!m) return null
  const a = m[4] === undefined ? 1 : parseFloat(m[4])
  if (a === 0) return null
  return { r: parseFloat(m[1]), g: parseFloat(m[2]), b: parseFloat(m[3]) }
}

function relativeLuminance({ r, g, b }) {
  const lin = (c) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

// Walks up from the element under the pointer to find the nearest actual
// painted background color (skipping transparent ancestors), then picks
// whichever of the two dot colors contrasts against it — real computed
// style run through the actual luminance formula, not a per-section table.
function contrastRgbFor(el) {
  let node = el
  while (node) {
    const bg = getComputedStyle(node).backgroundColor
    const rgb = parseRgbString(bg)
    if (rgb) return relativeLuminance(rgb) > LUMINANCE_CROSSOVER ? DOT_DARK_RGB : DOT_LIGHT_RGB
    node = node.parentElement
  }
  return DOT_LIGHT_RGB
}

// Site-wide replacement cursor: two concentric rings (amber outer, tan
// inner — see .custom-cursor__ring in cursor.css) around a center dot. The
// ring tracks the pointer exactly, every event. The dot doesn't track the
// pointer at all — it eases toward wherever the ring currently is, one
// rAF-driven step at a time, so it always trails smoothly a fixed distance
// behind rather than drifting independently.
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduceMotion) return undefined

    document.documentElement.classList.add('cursor-fx-enabled')
    setEnabled(true)
    return () => document.documentElement.classList.remove('cursor-fx-enabled')
  }, [])

  useEffect(() => {
    if (!enabled) return undefined
    const dot = dotRef.current
    const ringEl = ringRef.current
    if (!dot || !ringEl) return undefined

    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const dotPos = { x: pointer.x, y: pointer.y }
    let visible = false
    let activeSpot = null
    let rafTick = 0
    let rafColor = 0

    const clearSpot = () => {
      if (activeSpot) {
        activeSpot.style.backgroundImage = ''
        activeSpot = null
      }
    }

    const onMove = (e) => {
      if (!visible) {
        visible = true
        dot.style.opacity = '1'
        ringEl.style.opacity = '1'
        dotPos.x = e.clientX
        dotPos.y = e.clientY
      }

      pointer.x = e.clientX
      pointer.y = e.clientY
      ringEl.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`

      const isHover = !!e.target.closest(HOVER_SELECTOR)
      ringEl.classList.toggle('is-hover', isHover)
      dot.classList.toggle('is-hover', isHover)

      const spot = e.target.closest(SPOTLIGHT_SELECTOR)
      if (spot !== activeSpot) {
        clearSpot()
        activeSpot = spot
      }
      if (spot) {
        const rect = spot.getBoundingClientRect()
        spot.style.backgroundRepeat = 'no-repeat'
        spot.style.backgroundImage = `radial-gradient(220px circle at ${e.clientX - rect.left}px ${e.clientY - rect.top}px, rgb(${SPOTLIGHT_TINT} / 0.16), transparent 70%)`
      }

      // getComputedStyle walks are the expensive part here — throttle those
      // to once per frame, same rAF-gate pattern used across this codebase
      // (Header/DiscoverSection/PageLinks).
      if (!rafColor) {
        rafColor = requestAnimationFrame(() => {
          rafColor = 0
          dot.style.setProperty('--cursor-rgb', contrastRgbFor(e.target))
        })
      }
    }

    const onLeaveWindow = () => {
      visible = false
      dot.style.opacity = '0'
      ringEl.style.opacity = '0'
      clearSpot()
    }

    // The dot never reads the mouse — only the ring's current (already
    // exact) position — so it's always a fixed-ratio step behind the ring,
    // never behind the raw, jittery pointer input itself.
    const tick = () => {
      dotPos.x += (pointer.x - dotPos.x) * DOT_EASE
      dotPos.y += (pointer.y - dotPos.y) * DOT_EASE
      dot.style.transform = `translate3d(${dotPos.x}px, ${dotPos.y}px, 0) translate(-50%, -50%)`
      rafTick = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeaveWindow)
    rafTick = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeaveWindow)
      if (rafTick) cancelAnimationFrame(rafTick)
      if (rafColor) cancelAnimationFrame(rafColor)
      clearSpot()
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <div className="custom-cursor__ring" ref={ringRef} aria-hidden="true">
        <span className="custom-cursor__ring-inner" />
      </div>
      <div className="custom-cursor__dot" ref={dotRef} aria-hidden="true" />
    </>
  )
}
