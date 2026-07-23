import { useEffect, useRef } from 'react'
import './CertMarquee.css'

// Stroke icons, drawn inline so they inherit currentColor from the pill's
// icon disc and need no asset pipeline.
const ICONS = {
  seal: (
    <>
      <path d="m12 3 2.2 1.6 2.7-.3 1 2.5 2.4 1.4-.7 2.6.7 2.6-2.4 1.4-1 2.5-2.7-.3L12 21l-2.2-1.6-2.7.3-1-2.5L3.7 15l.7-2.6-.7-2.6 2.4-1.4 1-2.5 2.7.3L12 3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4 6.2v5.6c0 4.4 3.4 8.5 8 9.4 4.6-.9 8-5 8-9.4V6.2L12 3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="9" r="5" />
      <path d="M8.5 13.5 7 21l5-2.5L17 21l-1.5-7.5" />
    </>
  ),
  star: <path d="m12 3.5 2.7 5.5 6 .9-4.3 4.2 1 6-5.4-2.8L6.6 20l1-6L3.3 9.9l6-.9L12 3.5Z" />,
  crescent: <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.6 6.6 0 0 0 10.5 10.5Z" />,
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </>
  ),
  leaf: (
    <>
      <path d="M20 4C10 4 4 8.5 4 14.5A5.5 5.5 0 0 0 9.5 20C15.5 20 20 14 20 4Z" />
      <path d="M4 20 12 12" />
    </>
  ),
  sprout: (
    <>
      <path d="M12 21v-7" />
      <path d="M12 14c0-3.3 2.7-6 6-6 0 3.3-2.7 6-6 6Z" />
      <path d="M12 14c0-2.8-2.2-5-5-5 0 2.8 2.2 5 5 5Z" />
    </>
  ),
}

const CERTIFICATIONS = [
  { name: 'FSSAI', icon: 'seal', color: '#6b8e3c' },
  { name: 'HACCP', icon: 'shield', color: '#4a6b7c' },
  { name: 'ISO 22000', icon: 'award', color: '#9f8d1f' },
  { name: 'BRCGS', icon: 'star', color: '#c35531' },
  { name: 'Halal', icon: 'crescent', color: '#2f6d4f' },
  { name: 'Kosher', icon: 'check', color: '#5b4a8f' },
  { name: 'Organic', icon: 'leaf', color: '#3f7d2c' },
  { name: 'Vegan', icon: 'sprout', color: '#2a8f8f' },
]

// The 10-step control process every product runs through, as listed on the
// ZQA one-pager.
const ZQA_STEPS = [
  'Supplier qualification and audit',
  'Raw material identity testing',
  'Microbial contamination screening',
  'Heavy metal analysis',
  'Pesticide residue testing',
  'In-process quality checks',
  'Stability and shelf-life studies',
  'Final product verification',
  'Packaging integrity testing',
  'Storage condition monitoring',
]

// Headline figures behind the seal.
const ZQA_STATS = [
  { value: '12', label: 'step quality architecture' },
  { value: '825', label: 'verified testing parameters' },
  { value: '3', label: 'layer testing protocol' },
]

// The track holds this many identical copies of the list and slides left by
// exactly one copy's width before looping, which is what makes the seam
// invisible. It needs to be high enough that the copies still spanning the
// viewport at the animation's end point cover it — one copy of 8 pills is
// narrower than a wide desktop screen, so 2 copies would tear a gap open at
// the right edge mid-cycle. 4 leaves comfortable headroom at any width.
const COPIES = 4

// The sentence following "it's our DNA." — split to words so each can be lit
// individually as the section scrolls up. Kept as one string rather than a
// pre-split array so the copy stays readable/editable here.
const DNA_TAIL =
  'Every product is crafted to uncompromising standards, sourced through direct relationships with farmers, and traceable from their fields to your table.'
const DNA_WORDS = DNA_TAIL.split(' ')

// Where in the viewport the word-by-word reveal runs: starts when the
// paragraph's top is 82% down the screen, finishes by the time it reaches
// 30%. Between those two points every word lights in sequence.
const LIT_START_VH = 0.82
const LIT_END_VH = 0.3

// Words kept lit beyond the raw progress count, so the last word is fully
// white a little before the paragraph leaves the reveal zone rather than
// only at the exact end point.
const LIT_OVERSHOOT = 3

export default function CertMarquee() {
  const sectionRef = useRef(null)
  const tailRef = useRef(null)

  // Drops the dome in once the section comes into view.
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      section.classList.add('is-in')
      return undefined
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            section.classList.add('is-in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.15 },
    )
    io.observe(section)
    return () => io.disconnect()
  }, [])

  // Publishes --lit (a word count, fractional) from scroll position; the CSS
  // turns that into each word's opacity, so the paragraph fills in from dim
  // to white one word at a time. Nothing is written per-word from JS.
  useEffect(() => {
    const tail = tailRef.current
    if (!tail) return undefined

    // Reduced motion gets the finished state outright — the copy is the
    // point, the reveal isn't.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      tail.style.setProperty('--lit', DNA_WORDS.length + LIT_OVERSHOOT)
      return undefined
    }

    let raf = 0
    const update = () => {
      raf = 0
      const vh = window.innerHeight || 1
      const top = tail.getBoundingClientRect().top
      const start = vh * LIT_START_VH
      const end = vh * LIT_END_VH
      const p = Math.min(Math.max((start - top) / (start - end), 0), 1)
      tail.style.setProperty('--lit', (p * (DNA_WORDS.length + LIT_OVERSHOOT)).toFixed(3))
    }

    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
    <section id="certifications" className="certs" ref={sectionRef} aria-label="Certifications">
      {/* Copy adapted from Zeovus's own wording on zeovusfood.com. */}
      <div className="certs__dome">
        {/* Carries the two shape-outside floats that carve the text area to
            the circle, so every line wraps to the arc rather than to a
            rectangle. All copy inside is set at one size. */}
        <div className="certs__dome-copy">
          {/* Both shapes must precede the copy: a float can never sit higher
              than the point in the flow where it's encountered, so a
              ::after float lands below the text and its half of the circle
              stops lining up. Real elements, in order, keeps them level. */}
          <span className="certs__shape certs__shape--left" aria-hidden="true" />
          <span className="certs__shape certs__shape--right" aria-hidden="true" />

          <p className="certs__dome-body">
            Quality is not a department at Zeovus
            <br />
            <span className="specSpan">it&rsquo;s our DNA.</span>
          </p>

          {/* Lit word by word on scroll (--lit, published from
              CertMarquee.jsx); same size as the statement above. */}
          <p className="certs__dome-tail" ref={tailRef}>
            {DNA_WORDS.map((word, i) => (
              <span className="certs__word" key={`${word}-${i}`} style={{ '--w': i }}>
                {word}{' '}
              </span>
            ))}
          </p>
        </div>
      </div>

      <div className="certs__marquee">
        <div className="certs__track" style={{ '--copies': COPIES }}>
          {Array.from({ length: COPIES }, (_, copy) => (
            // Only the first copy is real content; the rest are visual padding
            // for the loop, so they're hidden from assistive tech.
            <ul className="certs__row" key={copy} aria-hidden={copy > 0}>
              {CERTIFICATIONS.map((cert) => (
                <li className="certs__pill" key={cert.name}>
                  <span className="certs__pill-icon" style={{ background: cert.color }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      {ICONS[cert.icon]}
                    </svg>
                  </span>
                  <span className="certs__pill-label">{cert.name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="certs__foot">
        <p className="certs__message">
          From flours and pulses to spices and ready-to-eat — every range carries the same
          standard.
        </p>
        <a href="#products" className="certs__cta">
          View our Products
        </a>
      </div>
    </section>

      {/* Kept as its own section rather than folded into .certs above: that
          one is sized to fill exactly 100svh, and adding content inside it
          would push the dome and marquee back out of that budget. */}
      <section className="zqa" aria-labelledby="zqa-title">
        <div className="zqa__inner">
          {/* Left: the control process, as a checklist. */}
          <div className="zqa__panel">
            <p className="zqa__eyebrow">Quality Assurance</p>
            <h3 className="zqa__panel-title">Our promise made tangible</h3>
            <p className="zqa__panel-lead">
              Every Zeovus product undergoes a rigorous quality control process:
            </p>
            <ul className="zqa__list">
              {ZQA_STEPS.map((step) => (
                <li className="zqa__step" key={step}>
                  <svg className="zqa__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 13 4.5 4.5L19 7" />
                  </svg>
                  {step}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: what the mark means. */}
          <div className="zqa__body">
            <h2 className="zqa__title" id="zqa-title">
              Quality &amp; Certifications
            </h2>
            <p className="zqa__sub">Excellence through verification</p>

            <p className="zqa__text">
              Every product we create earns the Zeovus Quality Assurance Seal only after
              passing our proprietary, 12-step quality architecture built on 825 verified and
              validated testing parameters. From supplier audits to raw material
              authentication, every stage is verified, validated, and proven.
            </p>
            <p className="zqa__text">
              Our triple-layer testing protocol — covering incoming materials, in-process
              monitoring, and in-house certified finished goods — ensures unmatched safety,
              purity, and consistency.
            </p>

            <ul className="zqa__stats">
              {ZQA_STATS.map((stat) => (
                <li className="zqa__stat" key={stat.label}>
                  <span className="zqa__stat-value">{stat.value}</span>
                  <span className="zqa__stat-label">{stat.label}</span>
                </li>
              ))}
            </ul>

            <p className="zqa__kicker">
              When you see the <strong>ZQA</strong> mark, you&rsquo;re not just holding a
              product that meets global standards — you&rsquo;re holding one that defines them.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
