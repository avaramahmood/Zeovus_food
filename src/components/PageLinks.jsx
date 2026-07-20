import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useFrameSequence } from '../hooks/useFrameSequence'
import './PageLinks.css'

// Placeholder: reuses the Hero's own frame sequence until this section gets
// its own footage. Note this is a SECOND, independent playback of those 297
// frames — same hook, its own Image array and rAF loop — so the files are
// HTTP-cached but the decode/memory cost is paid twice. Worth pointing at
// dedicated (and ideally shorter) frames once they exist.
const FRAME_COUNT = 297
const FRAME_FPS = 10
const FRAME_PATH = '/Videos/hero-frames'

// `photo` tints each card's background-image placeholder until real
// photography lands — one tone per card, drawn from the brand palette so the
// row reads as a set rather than five unrelated blocks.
const PAGES = [
  { key: 'story', label: 'Our Story', photo: '#2a3c22', to: '/our-story' },
  { key: 'innovation', label: 'Innovation', photo: '#c4400d', to: '/innovation' },
  { key: 'manufacturing', label: 'Manufacturing & Capabilities', photo: '#4a4f35', to: '/manufacturing' },
  { key: 'partner', label: 'Partner With Us', photo: '#7d6a0f', to: '/partner' },
  { key: 'contact', label: 'Contact Us', photo: '#8f2d13', to: '/contact' },
]

const COUNT = PAGES.length

// Cards finish flowing in by this fraction of the section's scroll, leaving
// the rest as breathing room with the full list settled on screen.
const REVEAL_SPAN = 0.8

export default function PageLinks() {
  const sectionRef = useRef(null)
  const { canvasRef, isLoaded } = useFrameSequence({
    frameCount: FRAME_COUNT,
    framePath: FRAME_PATH,
    fps: FRAME_FPS,
  })

  // Same pattern as the other scroll-driven sections: JS only publishes --p
  // (here 0 → COUNT), and CSS derives each card's own 0→1 progress from it
  // via --i, so the cards flow down one after another as you scroll.
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      section.style.setProperty('--p', COUNT)
      return undefined
    }

    let raf = 0
    const update = () => {
      raf = 0
      const rect = section.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const scrollable = Math.max(rect.height - vh, 1)
      const scrolled = Math.min(Math.max(-rect.top, 0), scrollable)
      const raw = scrolled / scrollable
      const p = Math.min(raw / REVEAL_SPAN, 1) * COUNT
      section.style.setProperty('--p', p.toFixed(4))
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
    <section id="explore" className="pages" ref={sectionRef} style={{ '--count': COUNT }}>
      <div className="pages__stage">
        <canvas ref={canvasRef} className={`pages__video ${isLoaded ? 'is-loaded' : ''}`} aria-hidden="true" />
        <div className="pages__scrim" />

        <div className="pages__inner">
          <p className="pages__eyebrow">Explore Zeovus</p>

          <div className="pages__row">
            {PAGES.map((page, i) => (
              <Link
                to={page.to}
                className="pages__card"
                key={page.key}
                style={{ '--i': i, '--photo': page.photo }}
              >
                <div
                  className="pages__card-media"
                  role="img"
                  aria-label={`Placeholder — [IMAGE: ${page.label.toLowerCase()}]`}
                >
                  <span className="pages__card-tag">[IMAGE: {page.label.toLowerCase()}]</span>
                </div>

                <div className="pages__card-body">
                  <span className="pages__card-index">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="pages__card-label">{page.label}</h3>
                  <span className="pages__card-arrow" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14m0 0-7-7m7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
