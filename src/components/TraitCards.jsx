import { useEffect, useRef } from 'react'
import './TraitCards.css'

// "Deal from the pile" showcase, in two beats — every card moves in unison
// on both beats (no per-card stagger):
//   1. Cards fade in together, already piled at the deck's center — but
//      messily, not cleanly stacked, via a small per-card position jitter
//      (stackX/stackY) plus rotation (stackRot), like a shuffled physical
//      deck. They sit like that for a beat (see the setTimeout below).
//   2. After the hold, left/top/rotation animate out to fixed zigzag slots
//      all at once. Slots are spaced closer than the card width, so
//      neighbours overlap a little at the edges (matching the fanned
//      reference), while vertical zigzag offset keeps every label/media
//      readable.
//
// left/top are the FINAL slot center, as % of the deck container. `rot` is
// each card's final resting angle, `stackRot` is its angle while piled —
// tweak either directly to change the look.
//
// The deck spans the full viewport width (100vw) but cards are sized off
// its height (see .trait-card's height: 65% in TraitCards.css), so on wide
// screens a card is a much smaller fraction of the deck's width than of its
// height. That's what lets left range much wider (roughly 15–85) than top
// (roughly 37–63) without a rotated card's corner clipping into the
// heading above or off the edge of the screen.
//
// Default content for the homepage's "Quality you can verify" instance —
// the 6 products from Innovation's INNOVATION_PRODUCTS (src/data/
// innovationProducts.js), same names, just reshaped into this deck's label +
// media-placeholder format. Other pages reuse this same deck mechanic with
// their own `items`/`eyebrow`/`heading`/`id` (see PartnerPage's "Four ways
// to work with us" section).
const HOME_TRAITS = [
  {
    label: 'Chickpea & Soybean Spaghetti / Fettuccine',
    bg: 'var(--color-sage)',
    fg: 'var(--color-forest)',
    left: 17,
    top: 62,
    rot: -10,
    stackRot: 5,
    stackX: -13,
    stackY: 9,
    ox: 10,
    oy: 6,
    media: 'IMAGE: chickpea & soybean spaghetti / fettuccine',
    src: 'public/images/ChickpeaSoyabeanSpagetiProduct.png',
  },
  {
    label: 'Green Dal & Edamame Spaghetti',
    bg: 'var(--color-terracotta)',
    fg: 'var(--color-cream)',
    left: 30,
    top: 38,
    rot: -6,
    stackRot: -8,
    stackX: 8,
    stackY: -11,
    ox: 12,
    oy: 8,
    media: 'IMAGE: green dal & edamame spaghetti',
    src: 'public/images/GreenDalEdamameSpaghetti.png',
  },
  {
    label: 'High-Protein Pasta (seed-based)',
    bg: 'var(--color-amber)',
    fg: 'var(--color-forest)',
    left: 42,
    top: 62,
    rot: -2,
    stackRot: 7,
    stackX: -6,
    stackY: 5,
    ox: 9,
    oy: 7,
    media: 'IMAGE: high-protein pasta (seed-based)',
    src: 'public/images/HighProteinPasta.png',
  },
  {
    label: 'Protein Whole Wheat Flour',
    bg: 'var(--color-forest)',
    fg: 'var(--color-cream)',
    left: 55,
    top: 38,
    rot: 2,
    stackRot: -4,
    stackX: 12,
    stackY: 10,
    ox: 13,
    oy: 9,
    media: 'IMAGE: protein whole wheat flour',
    src: 'public/images/WholeWheatFlourProtein.png',
  },
  {
    label: 'Protein Flour Concentrate',
    bg: 'var(--color-tan)',
    fg: 'var(--color-forest)',
    left: 67,
    top: 62,
    rot: 6,
    stackRot: 9,
    stackX: -10,
    stackY: -6,
    ox: 11,
    oy: 6,
    media: 'IMAGE: protein flour concentrate',
    src: 'public/images/ProteinFloorConcentrate.png',
  },
  {
    label: 'Instant Smoothies',
    bg: 'var(--color-olive)',
    fg: 'var(--color-cream)',
    left: 80,
    top: 38,
    rot: 10,
    stackRot: -7,
    stackX: 7,
    stackY: -8,
    ox: 10,
    oy: 8,
    media: 'IMAGE: instant smoothies',
    src: 'public/images/MilkshakeProtein.png',
  },
]

const STACK_HOLD_MS = 2000

export default function TraitCards({
  id = 'quality',
  eyebrow = 'Our standard',
  heading = 'Quality you can verify.',
  items = HOME_TRAITS,
}) {
  const sectionRef = useRef(null)
  const deckRef = useRef(null)

  // Two-beat reveal: cards fade in piled (messily) at the deck's center,
  // hold there for STACK_HOLD_MS, then deal out to their zigzag slots.
  useEffect(() => {
    const deck = deckRef.current
    if (!deck) return undefined

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      deck.classList.add('is-in', 'is-dealt')
      return undefined
    }

    let dealTimer = 0
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            deck.classList.add('is-in')
            dealTimer = window.setTimeout(() => deck.classList.add('is-dealt'), STACK_HOLD_MS)
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.25 },
    )
    io.observe(deck)
    return () => {
      io.disconnect()
      window.clearTimeout(dealTimer)
    }
  }, [])

  // Subtle cursor-parallax: normalized -1..1 position over the deck,
  // written as CSS custom properties the cards read via calc(). Skipped
  // on touch devices and reduced motion.
  useEffect(() => {
    const deck = deckRef.current
    if (!deck) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    if (window.matchMedia('(pointer: coarse)').matches) return undefined

    const onMove = (e) => {
      const rect = deck.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1
      deck.style.setProperty('--cursor-x', x.toFixed(3))
      deck.style.setProperty('--cursor-y', y.toFixed(3))
    }
    const onLeave = () => {
      deck.style.setProperty('--cursor-x', 0)
      deck.style.setProperty('--cursor-y', 0)
    }

    deck.addEventListener('pointermove', onMove)
    deck.addEventListener('pointerleave', onLeave)
    return () => {
      deck.removeEventListener('pointermove', onMove)
      deck.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <section id={id} className="traits" ref={sectionRef}>
      <div className="container traits__head">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="section-heading traits__heading">{heading}</h2>
      </div>

      <div className="traits__deck" ref={deckRef}>
        {items.map((t, i) => (
          <div
            className="trait-card"
            key={t.label}
            style={{
              '--i': i,
              '--final-left': `${t.left}%`,
              '--final-top': `${t.top}%`,
              '--final-rot': `${t.rot}deg`,
              '--stack-rot': `${t.stackRot}deg`,
              '--stack-x': `${t.stackX}px`,
              '--stack-y': `${t.stackY}px`,
              '--ox': t.ox,
              '--oy': t.oy,
            }}
          >
            <div className="trait-card__spin" style={{ '--bg': t.bg, '--fg': t.fg }}>
              <span className="trait-card__label">{t.label}</span>
              <div className="trait-card__media">
                <img className="trait-card__media-img" src={t.src} alt={t.media.replace(/^IMAGE:\s*/i, '')} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
