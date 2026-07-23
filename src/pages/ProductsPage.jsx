import { useState } from 'react'
import { PRODUCT_CATEGORIES } from '../data/productCategories'

// No hero on this page. The categories are a nav rail down the left; picking
// one swaps the banner image beside it. First category is selected on load so
// the page never opens on an empty panel.
export default function ProductsPage() {
  const [activeKey, setActiveKey] = useState(PRODUCT_CATEGORIES[0].key)
  const active = PRODUCT_CATEGORIES.find((c) => c.key === activeKey) ?? PRODUCT_CATEGORIES[0]

  return (
    <div className="products-page">
      {/* The hero held the only <h1>; kept for document structure and screen
          readers now that nothing on the page states what it is. */}
      <h1 className="sr-only">Products</h1>

      {/* Full-bleed strip across the top of the page, ahead of everything
          else. Keyed on the category so React swaps the element rather than
          mutating src — that restarts the fade instead of leaving the old
          image showing until the new one decodes. */}
      <div className="products-banner" style={{ '--bg': active.light.bg }}>
        <img
          key={active.key}
          className="products-banner__img"
          src={active.src}
          alt={active.name}
        />
      </div>

      <div className="products-layout">
        <nav className="products-nav" aria-label="Product categories">
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat.key}
              className={`products-nav__item ${cat.key === activeKey ? 'is-active' : ''}`}
              onClick={() => setActiveKey(cat.key)}
              aria-current={cat.key === activeKey ? 'true' : undefined}
            >
              {cat.name}
            </button>
          ))}
        </nav>
      </div>
    </div>
  )
}
