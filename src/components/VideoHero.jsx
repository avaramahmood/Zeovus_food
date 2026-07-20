import { useEffect, useRef } from 'react'
import { useFrameSequence } from '../hooks/useFrameSequence'
import './VideoHero.css'

const FRAME_COUNT = 297
const FRAME_FPS = 10
const FRAME_PATH = '/Videos/hero-frames'

// Shared scroll-linked, frame-sequence-video hero — same video, same
// three-line pop/shift animation the homepage Hero uses, generalized so any
// page can reuse it with its own copy. `line2Width`/`line3Width` are the
// only thing a caller has to tune: an empirically-measured multiple of the
// title's own font size for that line's full rendered width (see the
// shift-math comment below) — no JS measurement, so it has to be supplied,
// not derived.
export default function VideoHero({
  id,
  kicker,
  line2,
  line2Width,
  line3Lead,
  line3Word,
  line3Width,
}) {
  const { canvasRef, isLoaded } = useFrameSequence({
    frameCount: FRAME_COUNT,
    framePath: FRAME_PATH,
    fps: FRAME_FPS,
  })

  // The DOM already IS the final, left-aligned layout. JS only publishes a
  // single scroll-progress value (--p: 0 → 1). CSS uses (1 - p) to push the
  // shifting words out to their spawn spread, so they settle into the exact
  // native positions with no measurement — robust across viewports & reloads.
  const heroRef = useRef(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--p', '1')
      return
    }

    let raf = 0
    const update = () => {
      raf = 0
      const range = 0.5 * (window.innerHeight || 1) // finish within half a viewport
      const p = Math.min(Math.max(window.scrollY / range, 0), 1)
      el.style.setProperty('--p', p.toFixed(4))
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
    <section
      id={id}
      className="hero"
      ref={heroRef}
      style={{ '--line2-width': line2Width, '--line3-width': line3Width }}
    >
      <canvas ref={canvasRef} className={`hero__canvas ${isLoaded ? 'is-loaded' : ''}`} />
      <div className="hero__overlay" />

      <h1 className="hero__title">
        <span className="hero__line">
          <span className="hero__word is-pop" style={{ '--i': 0 }}>
            {kicker}
          </span>
        </span>

        <span className="hero__line">
          <span className="hero__word hero__word--shift hero__word--fresh" style={{ '--i': 1 }}>
            <span className="hero__word-in is-pop">{line2}</span>
          </span>
        </span>

        <span className="hero__line">
          <span className="hero__word is-pop" style={{ '--i': 2 }}>
            {line3Lead}
          </span>{' '}
          <span className="hero__word hero__word--shift hero__word--warm" style={{ '--i': 3 }}>
            <span className="hero__word-in is-pop-big">{line3Word}</span>
          </span>
        </span>
      </h1>
    </section>
  )
}
