import { Link } from 'react-router-dom'
import VideoHero from '../components/VideoHero'
import { useInView } from '../hooks/useInView'
import { INNOVATION_PRODUCTS } from '../data/innovationProducts'

// Brand-tinted card themes, cycled down the showcase so consecutive pairs
// read as distinct without inventing new colors.
const CARD_THEMES = [
  { '--card-bg': 'var(--color-cream)', '--card-fg': 'var(--color-forest)', '--card-muted': 'rgba(42, 60, 34, 0.68)' },
  { '--card-bg': 'var(--color-forest)', '--card-fg': 'var(--color-cream)', '--card-muted': 'rgba(233, 215, 186, 0.72)' },
  { '--card-bg': 'var(--color-terracotta)', '--card-fg': 'var(--color-paper)', '--card-muted': 'rgba(253, 255, 222, 0.82)' },
]

export default function InnovationPage() {
  const rnd = useInView()

  return (
    <>
      <VideoHero
        id="innovation"
        kicker="Powering"
        line2="innovation through"
        line2Width={8.6}
        line3Lead="rigorous"
        line3Word="manufacturing"
        line3Width={12.1}
      />

      <section className="showcase-section">
        <div className="showcase">
          {INNOVATION_PRODUCTS.map((p, i) => (
            <div className={`showcase-row ${i % 2 === 1 ? 'is-reversed' : ''}`} key={p.key}>
              <div
                className="showcase-row__media"
                role="img"
                aria-label={`Placeholder — [IMAGE: ${p.name.toLowerCase()}]`}
              >
                <span className="showcase-row__media-tag">[IMAGE: {p.name.toLowerCase()}]</span>
              </div>

              <div className="showcase-row__text">
                <article className="showcase-card" style={CARD_THEMES[i % CARD_THEMES.length]}>
                  <div className="showcase-card__tags">
                    <span className="showcase-card__tag">
                      {p.stat} {p.statLabel}
                    </span>
                    {p.tags.map((tag) => (
                      <span className="showcase-card__tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="showcase-card__title">{p.name}</h3>
                  <p className="showcase-card__sub">{p.hook}</p>
                  <Link
                    to="/partner"
                    className="showcase-card__arrow"
                    aria-label={`Enquire about ${p.name}`}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M7 17 17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </Link>
                </article>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="page-section" ref={rnd.ref}>
        <div className="container">
          <blockquote className={`callout-quote reveal ${rnd.isVisible ? 'is-visible' : ''}`}>
            <p className="callout-quote__text">
              <span className="callout-quote__mark" aria-hidden="true">&ldquo;</span>
              Every one of these started as a{' '}
              <span className="callout-quote__hl">formulation brief</span>, not a recipe —
              innovation and manufacturing sit in the{' '}
              <span className="callout-quote__hl">same building</span> here, so neither one is
              ever the side project.
              <span className="callout-quote__mark" aria-hidden="true">&rdquo;</span>
            </p>
            <Link to="/partner" className="callout-quote__author">
              <span className="callout-quote__avatar" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 3h6M10 3v5.5L5 18a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9.5V3" />
                  <path d="M7.5 14h9" />
                </svg>
              </span>
              <span className="callout-quote__name">Bring us your formulation brief</span>
            </Link>
          </blockquote>
        </div>
      </section>
    </>
  )
}
