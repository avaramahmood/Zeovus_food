import { useEffect, useRef } from 'react'
import './CategoryCarousel.css'

// 6 categories, each with a hand-tuned palette rather than one mixed from a
// brand token: deriving variants algorithmically turned the earthier brand
// hues (gold, tan) into muddy khakis, so every category instead defines its
// own dark `bg` explicitly, with `fg` picked for contrast against it.
// `photo` tints that category's photo placeholder behind everything.
const CATEGORIES = [
  {
    key: 'staples',
    name: 'Staples & Dry Groceries',
    src: 'public/images/StapleandDryGroceries.png',
    packshotSrc: 'public/images/staplesub.png',
    tagline: 'Rice, flours & pantry essentials, done right.',
    photo: '#6b4a2a',
    bg: '#6b4a2a',
    fg: '#f7e9cf',
  },
  {
    key: 'spices',
    name: 'Spices & Seasonings',
    src: 'public/images/SpicesAndSeasoning.png',
    packshotSrc: 'public/images/spicessub.png',
    tagline: 'Guntur chillies, aged spice, blended for depth.',
    photo: '#8f2d13',
    bg: '#8f2d13',
    fg: '#ffe3d5',
  },
  {
    key: 'instant',
    name: 'Ready-to-Eat & Instant Foods',
    src: 'public/images/readytoeat.png',
    packshotSrc: 'public/images/ChickpeaSoyabeanSpagetiProduct.png',
    tagline: 'Restaurant flavour, ready in minutes.',
    photo: '#c4400d',
    bg: '#c4400d',
    fg: '#fff0e4',
  },
  {
    key: 'condiments',
    name: 'Condiments & Sauces',
    src: 'public/images/Condiments&Sauces.png',
    packshotSrc: 'public/images/Sauceessub.png',
    tagline: 'The finishing touch for every plate.',
    photo: '#7d6a0f',
    bg: '#7d6a0f',
    fg: '#fbf3cd',
  },
  {
    key: 'snacking',
    name: 'Healthy Snacking',
    src: 'public/images/HealthySnacking.png',
    packshotSrc: 'public/images/frozensub.jpg',
    tagline: 'Guilt-free bites, full of flavour.',
    photo: '#3f5c1c',
    bg: '#3f5c1c',
    fg: '#eef7dc',
  },
  {
    key: 'beverages',
    name: 'Beverages & Drinks',
    src: 'public/images/Beverages&juices-clean.png',
    packshotSrc: 'public/images/Juicesub.png',
    tagline: 'Brews, blends & refreshers worth pouring.',
    photo: '#1d5566',
    bg: '#1d5566',
    fg: '#e0f2f7',
  },
]

const COUNT = CATEGORIES.length

export default function CategoryCarousel() {
  const sectionRef = useRef(null)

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
      className="carousel"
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
              '--pill-bg': cat.bg,
              '--pill-fg': cat.fg,
            }}
          >
            <div className="carousel__slide-media">
              <img className="carousel__slide-img" src={cat.src} alt="" />
            </div>

            {/* Every slide carries its own complete pill, identically placed
                and sized, differing only in palette + copy. Stacked by the
                slide's z-index, so the one below is simply uncovered as this
                slide's bottom edge rises past it. */}
            <div className="carousel__pill">
              <span className="carousel__pill-thumb">
                <img className="carousel__pill-thumb-img" src={cat.packshotSrc} alt={`${cat.name} packshot`} />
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
      </div>
    </section>
  )
}
