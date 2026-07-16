import { useMemo, useState } from 'react'
import Reveal from './Reveal'
import { CATEGORIES, PRODUCTS } from '../data/products'
import './ProductShowcase.css'

export default function ProductShowcase() {
  const [active, setActive] = useState('All')

  const filtered = useMemo(
    () => (active === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === active)),
    [active],
  )

  return (
    <section id="products" className="section products">
      <div className="container">
        <Reveal as="p" className="eyebrow">
          Our Range
        </Reveal>
        <Reveal as="h2" delay={1} className="section-heading">
          214+ premium products, one promise of quality.
        </Reveal>

        <Reveal delay={2} className="products__filters">
          {CATEGORIES.map((cat) => {
            const count = cat === 'All' ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === cat).length
            return (
              <button
                key={cat}
                type="button"
                className={`products__filter ${active === cat ? 'is-active' : ''}`}
                onClick={() => setActive(cat)}
              >
                {cat} <span>{count}</span>
              </button>
            )
          })}
        </Reveal>

        <div className="products__grid">
          {filtered.map((product, i) => (
            <Reveal as="article" key={product.id} delay={(i % 4) + 1} className="product-card">
              <div className="product-card__image">
                <img src={product.image} alt={product.name} loading="lazy" />
              </div>
              <span className="product-card__origin">{product.origin}</span>
              <h3 className="product-card__name">{product.name}</h3>
              <p className="product-card__desc">{product.desc}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="products__cta">
          <a href="#contact" className="btn btn--outline">
            View Full Catalog
          </a>
        </Reveal>
      </div>
    </section>
  )
}
