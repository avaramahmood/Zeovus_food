import Reveal from './Reveal'
import { REGIONS } from '../data/sourcing'
import './GlobalSourcing.css'

export default function GlobalSourcing() {
  return (
    <section className="section sourcing">
      <div className="container">
        <div className="sourcing__head">
          <div>
            <Reveal as="p" className="eyebrow">
              Direct From The Source
            </Reveal>
            <Reveal as="h2" delay={1} className="section-heading">
              Farmers first, set go!
            </Reveal>
            <Reveal as="p" delay={2} className="section-sub sourcing__lede">
              Direct relationships with farmers and producers, ensuring fair
              trade practices and sustainable sourcing across five continents.
            </Reveal>
          </div>
          <Reveal delay={2}>
            <a href="#about" className="btn btn--outline">
              Explore Our Sourcing
            </a>
          </Reveal>
        </div>

        <Reveal className="sourcing__map">
          <img
            src="/images/2026-02-05-global-sourcing-map.webp"
            alt="Map of Zeovus Food's global sourcing regions"
            loading="lazy"
          />
        </Reveal>

        <div className="sourcing__grid">
          {REGIONS.map((region, i) => (
            <Reveal
              as="article"
              key={region.country}
              delay={(i % 4) + 1}
              className={`sourcing-card sourcing-card--${region.tint}`}
            >
              <h3>{region.country}</h3>
              <p>{region.products}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
