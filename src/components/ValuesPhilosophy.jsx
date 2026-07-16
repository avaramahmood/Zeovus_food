import Reveal from './Reveal'
import { VALUES } from '../data/values'
import './ValuesPhilosophy.css'

export default function ValuesPhilosophy() {
  return (
    <section id="about" className="section philosophy">
      <div className="container">
        <Reveal as="p" className="eyebrow philosophy__eyebrow">
          Brand Philosophy
        </Reveal>
        <Reveal as="blockquote" delay={1} className="philosophy__quote">
          &ldquo;At Zeovus, quality is not a department —
          <br className="philosophy__quote-break" /> it&rsquo;s our DNA.&rdquo;
        </Reveal>

        <div className="philosophy__grid">
          {VALUES.map((value, i) => (
            <Reveal as="div" key={value.number} delay={(i % 4) + 1} className="value-card">
              <span className="value-card__number">{value.number}</span>
              <h3>{value.title}</h3>
              <p>{value.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
