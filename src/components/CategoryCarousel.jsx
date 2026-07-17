import { useEffect, useRef, useState } from 'react'
import './CategoryCarousel.css'

// 7 categories, each with a hand-tuned palette rather than one mixed from a
// brand token: deriving light/dark variants algorithmically turned the
// earthier brand hues (gold, tan) into muddy khakis, so every category
// instead defines its own `light` and `dark` pair explicitly — both always
// present, so the theme toggle can never land on an undefined variant.
// `fg` is picked per pair for contrast against its own `bg`.
// `photo` tints that category's photo placeholder behind everything.
const CATEGORIES = [
  {
    key: 'staples',
    name: 'Staples & Dry Groceries',
    tagline: 'Rice, flours & pantry essentials, done right.',
    photo: '#6b4a2a',
    light: { bg: '#f0d9a8', fg: '#4a3418' },
    dark: { bg: '#6b4a2a', fg: '#f7e9cf' },
  },
  {
    key: 'spices',
    name: 'Spices & Seasonings',
    tagline: 'Guntur chillies, aged spice, blended for depth.',
    photo: '#8f2d13',
    light: { bg: '#f2a98c', fg: '#5c2210' },
    dark: { bg: '#8f2d13', fg: '#ffe3d5' },
  },
  {
    key: 'instant',
    name: 'Ready-to-Eat & Instant Foods',
    tagline: 'Restaurant flavour, ready in minutes.',
    photo: '#c4400d',
    light: { bg: '#ffb98a', fg: '#5e2708' },
    dark: { bg: '#c4400d', fg: '#fff0e4' },
  },
  {
    key: 'condiments',
    name: 'Condiments & Sauces',
    tagline: 'The finishing touch for every plate.',
    photo: '#7d6a0f',
    light: { bg: '#f5dd7a', fg: '#4a3f06' },
    dark: { bg: '#7d6a0f', fg: '#fbf3cd' },
  },
  {
    key: 'beverages',
    name: 'Beverages & Wellness Drinks',
    tagline: 'Nourishing sips, naturally sourced.',
    photo: '#4e6b2c',
    light: { bg: '#d3e0a3', fg: '#33421a' },
    dark: { bg: '#4e6b2c', fg: '#eef5d9' },
  },
  {
    key: 'snacking',
    name: 'Healthy Snacking',
    tagline: 'Guilt-free bites, full of flavour.',
    photo: '#3f5c1c',
    light: { bg: '#c2dd8e', fg: '#2c3f13' },
    dark: { bg: '#3f5c1c', fg: '#eef7dc' },
  },
  {
    key: 'gifting',
    name: 'Gifting & Festival Packs',
    tagline: 'Curated hampers for every celebration.',
    photo: '#6b1526',
    light: { bg: '#e8a3b0', fg: '#4d1420' },
    dark: { bg: '#6b1526', fg: '#ffdfe5' },
  },
]

const COUNT = CATEGORIES.length

export default function CategoryCarousel() {
  const sectionRef = useRef(null)
  const [theme, setTheme] = useState('light')

  // JS does exactly one thing here: publish --p (0 → COUNT-1) from the raw
  // scroll position. Everything visual — which slide is where, which pill is
  // revealed, every color — is derived from --p in CSS. There is no wipe
  // animation and no color written from JS: each slide simply carries its
  // own full copy of the pill (in its own palette), stacked by z-index, and
  // a slide's overflow:hidden bottom edge is what uncovers the pill of the
  // slide beneath it as it travels up. See CategoryCarousel.css.
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isMobile = window.matchMedia('(max-width: 860px)').matches
    if (reduceMotion || isMobile) return undefined

    let raf = 0
    const update = () => {
      raf = 0
      const rect = section.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const scrollable = Math.max(rect.height - vh, 1)
      const scrolled = Math.min(Math.max(-rect.top, 0), scrollable)
      section.style.setProperty('--p', ((scrolled / scrollable) * (COUNT - 1)).toFixed(4))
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
      id="products"
      className={`carousel carousel--theme-${theme}`}
      ref={sectionRef}
      aria-label="Product categories"
      style={{ '--count': COUNT }}
    >
      <div className="carousel__stage">
        {CATEGORIES.map((cat, i) => (
          <div
            key={cat.key}
            className="carousel__slide"
            style={{
              '--i': i,
              '--photo': cat.photo,
              '--light-bg': cat.light.bg,
              '--light-fg': cat.light.fg,
              '--dark-bg': cat.dark.bg,
              '--dark-fg': cat.dark.fg,
            }}
          >
            <div
              className="carousel__slide-media"
              role="img"
              aria-label={`Placeholder — [IMAGE: ${cat.name.toLowerCase()} hero]`}
            >
              <span className="carousel__slide-tag">[IMAGE: {cat.name.toLowerCase()} hero]</span>
            </div>

            {/* Every slide carries its own complete pill, identically placed
                and sized, differing only in palette + copy. Stacked by the
                slide's z-index, so the one below is simply uncovered as this
                slide's bottom edge rises past it. */}
            <div className="carousel__pill">
              <span
                className="carousel__pill-thumb"
                role="img"
                aria-label={`Placeholder — [PNG: ${cat.name.toLowerCase()} packshot]`}
              >
                <span className="carousel__pill-thumb-tag">PNG</span>
              </span>
              <span className="carousel__pill-body">
                <h3 className="carousel__pill-title">{cat.name}</h3>
                <p className="carousel__pill-tagline">{cat.tagline}</p>
              </span>
              <span className="carousel__pill-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14m0 0-7-7m7 7-7 7" />
                </svg>
              </span>
            </div>
          </div>
        ))}

        {/* Global UI, above every slide and outside them, so it never moves
            or gets clipped by a slide's travel. */}
        <div className="carousel__ui">
          <div className="carousel__theme-toggle" role="group" aria-label="Card color theme">
            <button
              type="button"
              className={theme === 'light' ? 'is-active' : ''}
              onClick={() => setTheme('light')}
              aria-pressed={theme === 'light'}
            >
              Light
            </button>
            <button
              type="button"
              className={theme === 'dark' ? 'is-active' : ''}
              onClick={() => setTheme('dark')}
              aria-pressed={theme === 'dark'}
            >
              Dark
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
