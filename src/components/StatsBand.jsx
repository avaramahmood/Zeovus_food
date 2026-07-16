import Reveal from './Reveal'
import './StatsBand.css'

const STATS = [
  { value: '825', label: 'Quality Parameters' },
  { value: '5', label: 'Continents Sourced' },
  { value: '12', label: 'Processing Techniques' },
  { value: '3', label: 'Global Hubs' },
]

export default function StatsBand() {
  return (
    <section className="stats-band">
      <div className="container stats-band__inner">
        <Reveal as="p" className="eyebrow eyebrow--light">
          The Zeovus Difference
        </Reveal>

        <div className="stats-band__grid">
          {STATS.map((stat, i) => (
            <Reveal as="div" key={stat.label} delay={(i % 4) + 1} className="stats-band__item">
              <span className="stats-band__value">{stat.value}</span>
              <span className="stats-band__label">{stat.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
