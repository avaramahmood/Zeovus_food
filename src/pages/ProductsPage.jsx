import PageHero from '../components/PageHero'
import { useInView } from '../hooks/useInView'
import { PRODUCT_CATEGORIES } from '../data/productCategories'

export default function ProductsPage() {
  const grid = useInView()

  return (
    <>
      <PageHero
        variant="products"
        eyebrow="Our range"
        title="Seven categories. One standard."
        sub="From flours and pulses to spices and ready-to-eat — every range carries the same Zeovus Quality Assurance standard."
      />

      <section className="page-section" ref={grid.ref}>
        <div className="container">
          <div className="products-grid">
            {PRODUCT_CATEGORIES.map((cat, i) => (
              <div
                className={`product-card reveal ${grid.isVisible ? 'is-visible' : ''}`}
                key={cat.key}
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <div
                  className="product-card__media"
                  role="img"
                  aria-label={`Placeholder — [IMAGE: ${cat.name.toLowerCase()} hero]`}
                  style={{ '--bg': cat.light.bg, '--fg': cat.light.fg }}
                >
                  [IMAGE: {cat.name.toLowerCase()}]
                </div>
                <div className="product-card__body">
                  <h3 className="product-card__name">{cat.name}</h3>
                  <p className="product-card__tagline">{cat.tagline}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
