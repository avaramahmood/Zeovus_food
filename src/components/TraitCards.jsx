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
// left/top are the FINAL slot center, as % of the deck container (which
// has a fixed aspect-ratio so percentages stay proportionally correct at
// any width). `rot` is each card's final resting angle, `stackRot` is its
// angle while piled — tweak either directly to change the look.
//
// Default content for the homepage's "Quality you can verify" instance.
// Other pages reuse this same deck mechanic with their own `items`/`eyebrow`/
// `heading`/`id` (see PartnerPage's "Four ways to work with us" section).
const HOME_TRAITS = [
  {
    label: 'Pesticide Free',
    bg: 'var(--color-sage)',
    fg: 'var(--color-forest)',
    left: 5,
    top: 70,
    rot: -7,
    stackRot: 4,
    stackX: -14,
    stackY: 10,
    ox: 10,
    oy: 6,
    media: 'IMAGE: pesticide-free field / raw crop, macro',
  },
  {
    label: 'Stone Milled',
    bg: 'var(--color-terracotta)',
    fg: 'var(--color-cream)',
    left: 22,
    top: 31,
    rot: -3,
    stackRot: -6,
    stackX: 10,
    stackY: -12,
    ox: 13,
    oy: 8,
    media: 'IMAGE: stone mill mid-grind, macro',
  },
  {
    label: 'No Additives',
    bg: 'var(--color-amber)',
    fg: 'var(--color-forest)',
    left: 50,
    top: 70,
    rot: 5,
    stackRot: 2,
    stackX: -6,
    stackY: 6,
    ox: 9,
    oy: 7,
    media: 'IMAGE: clean-label ingredient flatlay',
  },
  {
    label: '100% Traceable',
    bg: 'var(--color-forest)',
    fg: 'var(--color-cream)',
    left: 73,
    top: 30,
    rot: 9,
    stackRot: -4,
    stackX: 12,
    stackY: 8,
    ox: 13,
    oy: 9,
    media: 'IMAGE: batch traceability code, macro tag',
  },
  {
    label: 'Responsible Practices',
    bg: 'var(--color-tan)',
    fg: 'var(--color-forest)',
    left: 90,
    top: 70,
    rot: -6,
    stackRot: 7,
    stackX: -10,
    stackY: -8,
    ox: 11,
    oy: 6,
    media: 'IMAGE: community / farmer partnership, documentary',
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
              <div className="trait-card__media" role="img" aria-label={`Placeholder — ${t.media}`}>
                <span className="trait-card__media-tag">[{t.media}]</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
