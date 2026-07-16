import Reveal from './Reveal'
import { GROUP_BRANDS } from '../data/groupBrands'
import './GroupBrands.css'

export default function GroupBrands() {
  return (
    <section className="group-brands">
      <div className="container group-brands__head">
        <Reveal as="p" className="eyebrow eyebrow--light">
          The Zeovus Group
        </Reveal>
        <Reveal as="h2" delay={1} className="section-heading section-heading--light">
          Where vision meets impact.
        </Reveal>
      </div>

      <div className="group-brands__list">
        {GROUP_BRANDS.map((brand, i) => (
          <div key={brand.name} className={`group-brand group-brand--${brand.tint} ${i % 2 ? 'group-brand--reverse' : ''}`}>
            <div className="container group-brand__inner">
              <Reveal className="group-brand__image">
                <img src={brand.image} alt={brand.name} loading="lazy" />
              </Reveal>
              <Reveal delay={1} className="group-brand__text">
                <h3>{brand.name}</h3>
                <p>{brand.desc}</p>
              </Reveal>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
