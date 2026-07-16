import { useEffect, useRef } from 'react'
import { useFrameSequence } from '../hooks/useFrameSequence'
import Marquee from './Marquee'
import './Hero.css'

const HERO_FRAME_COUNT = 297
const HERO_FRAME_FPS = 10
const HERO_FRAME_PATH = '/Videos/hero-frames'

const DELIVERABLES = [
  '825+ Quality Parameters',
  'HACCP Certified',
  'ISO 22000',
  '5 Continents Sourced',
  '214+ Premium Products',
  '100% Traceable',
  'Organic Certified',
  'ZQA Certified',
  '50+ Retail Partners',
  '15+ Countries Served',
]

export default function Hero() {
  const { canvasRef, isLoaded } = useFrameSequence({
    frameCount: HERO_FRAME_COUNT,
    framePath: HERO_FRAME_PATH,
    fps: HERO_FRAME_FPS,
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
    <>
      <section id="home" className="hero" ref={heroRef}>
        <canvas ref={canvasRef} className={`hero__canvas ${isLoaded ? 'is-loaded' : ''}`} />
        <div className="hero__overlay" />

        <h1 className="hero__title">
          <span className="hero__line">
            <span className="hero__word is-pop" style={{ '--i': 0 }}>
              Bringing
            </span>
          </span>

          <span className="hero__line">
            <span className="hero__word hero__word--shift hero__word--fresh" style={{ '--i': 1 }}>
              <span className="hero__word-in is-pop">the&nbsp;world&rsquo;s&nbsp;finest</span>
            </span>
          </span>

          <span className="hero__line">
            <span className="hero__word is-pop" style={{ '--i': 2 }}>
              into&nbsp;every
            </span>{' '}
            <span className="hero__word hero__word--shift hero__word--warm" style={{ '--i': 3 }}>
              <span className="hero__word-in is-pop-big">home</span>
            </span>
          </span>
        </h1>
      </section>

      <Marquee items={DELIVERABLES} />
    </>
  )
}
