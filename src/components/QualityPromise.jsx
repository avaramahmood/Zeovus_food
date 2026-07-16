import Reveal from './Reveal'
import './QualityPromise.css'

const PILLARS = [
  {
    title: 'Pesticide Free',
    desc: 'Rigorously tested for chemical residues.',
  },
  {
    title: 'Stone Milled',
    desc: 'Traditional techniques, authentic taste.',
  },
  {
    title: 'No Additives',
    desc: 'Pure ingredients, nothing artificial.',
  },
  {
    title: '100% Traceable',
    desc: 'From farm to table transparency.',
  },
]

export default function QualityPromise() {
  return (
    <section id="quality" className="section quality">
      <div className="container quality__grid">
        <Reveal className="quality__image">
          <img src="/images/farm/2026-02-07-indian-spice-field.webp" alt="Indian spice field where Zeovus sources ingredients" loading="lazy" />
        </Reveal>

        <div className="quality__content">
          <Reveal as="p" className="eyebrow">
            Quality Promise
          </Reveal>
          <Reveal as="h2" delay={1} className="section-heading">
            Only carefully selected ingredients, tested at every step.
          </Reveal>
          <Reveal as="p" delay={2} className="section-sub quality__lede">
            Every batch is tested against 825+ quality parameters before it
            ever reaches your table.
          </Reveal>

          <div className="quality__pillars">
            {PILLARS.map((pillar, i) => (
              <Reveal as="div" key={pillar.title} delay={(i % 4) + 1} className="quality__pillar">
                <span className="quality__pillar-mark" aria-hidden="true" />
                <h3>{pillar.title}</h3>
                <p>{pillar.desc}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={4}>
            <a href="#about" className="btn btn--primary">
              Check Out Our Quality
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
