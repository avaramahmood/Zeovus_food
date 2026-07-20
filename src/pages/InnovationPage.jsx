import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { useInView } from '../hooks/useInView'
import { INNOVATION_PRODUCTS } from '../data/innovationProducts'

export default function InnovationPage() {
  const products = useInView()
  const rnd = useInView()

  return (
    <>
      <PageHero
        variant="innovation"
        eyebrow="Standard staples. Re-engineered."
        title="Manufacturing is what makes innovation possible."
        sub="Our standard catalogue is trusted the world over. Our innovation range is what happens when that same manufacturing discipline is pointed at a harder problem — more protein, more fibre, same taste, in the formats global buyers are already reaching for."
      />

      <section className="page-section" ref={products.ref}>
        <div className="container">
          <div className={`page-section__head reveal ${products.isVisible ? 'is-visible' : ''}`}>
            <p className="eyebrow">The innovation range</p>
            <h2 className="section-heading">Ordered by global demand.</h2>
          </div>

          <div className="info-grid">
            {INNOVATION_PRODUCTS.map((p, i) => (
              <div
                className={`info-card reveal ${products.isVisible ? 'is-visible' : ''}`}
                key={p.key}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div
                  className="info-card__media"
                  role="img"
                  aria-label={`Placeholder — [IMAGE: ${p.name.toLowerCase()}]`}
                >
                  [IMAGE: {p.name.toLowerCase()}]
                </div>
                <h3 className="info-card__title">{p.name}</h3>
                <p className="info-card__body">{p.hook}</p>
                <div className="info-card__stat">
                  <span className="info-card__stat-num">{p.stat}</span>
                  <span className="info-card__stat-label">{p.statLabel}</span>
                </div>
                {p.tags.length > 0 && (
                  <div className="info-card__tags">
                    {p.tags.map((tag) => (
                      <span className="info-card__tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-section--tint" ref={rnd.ref}>
        <div className="container">
          <div className={`callout-band reveal ${rnd.isVisible ? 'is-visible' : ''}`}>
            <p className="eyebrow">R&amp;D capability</p>
            <h2 className="callout-band__title">
              Every one of these started as a formulation brief, not a recipe.
            </h2>
            <p className="callout-band__body">
              Innovation and manufacturing sit in the same building here — our R&amp;D team
              builds it, our production lines scale it. Neither one is the side project.
            </p>
            <Link to="/partner" className="btn btn--primary" style={{ marginTop: '1.5rem' }}>
              Bring us your formulation brief →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
