import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import VideoHero from '../components/VideoHero'
import { useInView } from '../hooks/useInView'

const VALUES = [
  {
    title: 'Vision',
    tag: 'To be the world’s most trusted source of nature’s best food.',
    image: 'premium raw spices and grain fields, macro close-up',
    bg: '#f7dcdc',
    fg: '#2f6b63',
  },
  {
    title: 'Mission',
    tag: 'Manufacturing and exporting FMCG-grade staples the world can rely on.',
    image: 'quality-assurance lab / sealing line',
    bg: '#f4ecd8',
    fg: '#3e4a1f',
  },
  {
    title: 'Values',
    tag: 'Quality, trust, and innovation guide every decision we make.',
    image: 'food scientists trialing a new formulation',
    bg: 'var(--color-orange)',
    fg: 'var(--color-cream)',
    badge: 'Global-Ready',
  },
]

// Two-beat reveal for the value cards: piled up (smushed) with a slight
// fan of rotation, then — once in view — spread out into a clean vertical
// stack. Same "pile, hold, deal" idea TraitCards.jsx uses on the homepage,
// simplified to a vertical spread for this layout.
const SPREAD_DELAY_MS = 550

function useValuesStack() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      el.classList.add('is-in', 'is-spread')
      return undefined
    }

    let timer = 0
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('is-in')
            timer = window.setTimeout(() => el.classList.add('is-spread'), SPREAD_DELAY_MS)
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.3 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearTimeout(timer)
    }
  }, [])

  return ref
}

export default function OurStoryPage() {
  const journey = useInView()
  const pillars = useInView()
  const valuesStackRef = useValuesStack()
  const taste = useInView()
  const commitment = useInView()

  return (
    <>
      <VideoHero
        id="story"
        kicker="Delivering"
        line2="nature's best"
        line2Width={5.9}
        line3Lead="with absolute"
        line3Word="trust."
        line3Width={10.9}
      />

      <section className="page-section" ref={journey.ref}>
        <div className="container">
          <div className={`page-section__head reveal ${journey.isVisible ? 'is-visible' : ''}`}>
            <p className="eyebrow">Our journey</p>
            <h2 className="section-heading">An undated story, still being written.</h2>
          </div>
          <div className="journey-grid">
            <p className={`page-section__body reveal reveal-delay-1 ${journey.isVisible ? 'is-visible' : ''}`}>
              We started as sourcing specialists, dedicated to chasing the exceptional raw
              materials that define a region, from the fiery heat of Guntur&rsquo;s chillies to
              the fragrant heights of Himalayan basmati. That foundational instinct has never
              changed. What has evolved is the powerful infrastructure around it. Through an
              advanced manufacturing ecosystem featuring stone mills, cold-grind lines, IQF
              tunnels, and retort kitchens, we have built a rigorous quality architecture
              engineered to move food safely across international borders. Today, Zeovus Foods is
              as much a master producer as a premium source because we know that true B2B trust
              isn&rsquo;t won by the raw ingredient alone. It is forged by what happens to it next.
            </p>
            <div
              className={`journey-grid__media reveal reveal-delay-2 ${journey.isVisible ? 'is-visible' : ''}`}
              role="img"
              aria-label="Placeholder — [IMAGE: our journey — sourcing to manufacturing]"
            >
              <span className="journey-grid__media-tag">[IMAGE: our journey]</span>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section page-section--tint" ref={pillars.ref}>
        <div className="vision-grid">
          <div className={`vision-grid__text reveal ${pillars.isVisible ? 'is-visible' : ''}`}>
            <h2 className="vision-grid__heading">Standards Global</h2>
            <p className="vision-grid__body">
              We manufacture and export FMCG-grade staples, spices, and ready-to-eat foods that
              meet the stringent requirements of the world&rsquo;s most demanding retailers,
              distributors, and kitchens. Backed by an active in-house R&amp;D pipeline, we
              continuously re-engineer our offerings so that the same absolute trust extends to
              what we invent, not just what we source.
            </p>
            <Link to="/manufacturing" className="btn btn--tan" style={{ marginTop: '1.5rem' }}>
              View our standards
            </Link>
          </div>

          <div className="values-stack" ref={valuesStackRef}>
            {VALUES.map((v, i) => (
              <div
                className="value-card"
                key={v.title}
                style={{ '--i': i, '--bg': v.bg, '--fg': v.fg }}
              >
                <div
                  className="value-card__media"
                  role="img"
                  aria-label={`Placeholder — [IMAGE: ${v.image}]`}
                >
                  <span className="value-card__media-tag">[IMAGE: {v.image}]</span>
                </div>
                <div className="value-card__content">
                  <h3 className="value-card__title">{v.title}</h3>
                  <div>
                    <p className="value-card__body">{v.tag}</p>
                    {v.badge && (
                      <div className="value-card__badges">
                        <span className="value-card__badge">{v.badge}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section" ref={taste.ref}>
        <div className="container">
          <div className={`page-section__head reveal ${taste.isVisible ? 'is-visible' : ''}`}>
            <p className="eyebrow">Taste &amp; nutrition</p>
            <h2 className="section-heading">A taste the world recognises. Nutrition it demands.</h2>
          </div>
          <p className={`page-section__body reveal reveal-delay-1 ${taste.isVisible ? 'is-visible' : ''}`}>
            Our products are crafted around flavour profiles that global palates have already
            embraced and continue to reach for. Every product is benchmarked against what global
            health markets demand — high protein, high fibre, gluten free, plant-based, and clean
            label.
          </p>
          <p className={`page-section__body reveal reveal-delay-2 ${taste.isVisible ? 'is-visible' : ''}`}>
            Familiar taste. Credible nutrition. Retail-ready, anywhere.
          </p>
        </div>
      </section>

      <section className="page-section page-section--tint" ref={commitment.ref}>
        <div className="container">
          <div className={`callout-band reveal ${commitment.isVisible ? 'is-visible' : ''}`}>
            <p className="eyebrow">Our commitment</p>
            <h2 className="callout-band__title">
              We commit 1% of our profits to programs that support child nutrition, education,
              and stronger communities in the places we source from.
            </h2>
            <p className="callout-band__body">
              Because the world we manufacture for is the same world we source from.
            </p>
            <Link to="/manufacturing" className="btn btn--primary" style={{ marginTop: '1.5rem' }}>
              See how we build it →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
