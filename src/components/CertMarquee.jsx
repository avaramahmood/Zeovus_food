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

// The track holds this many identical copies of the list and slides left by
// exactly one copy's width before looping, which is what makes the seam
// invisible. It needs to be high enough that the copies still spanning the
// viewport at the animation's end point cover it — one copy of 8 pills is
// narrower than a wide desktop screen, so 2 copies would tear a gap open at
// the right edge mid-cycle. 4 leaves comfortable headroom at any width.
const COPIES = 4

export default function CertMarquee() {
  const sectionRef = useRef(null)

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

  return (
    <section id="certifications" className="certs" ref={sectionRef} aria-label="Certifications">
      {/* Copy adapted from Zeovus's own wording on zeovusfood.com. */}
      <div className="certs__dome">
        <p className="certs__dome-body">
          Quality is not a department at Zeovus<br></br><span className = "specSpan">it&rsquo;s our DNA.</span><br></br> Every product is crafted to
          uncompromising standards, sourced through direct relationships with farmers, and
          traceable from their fields to your table.
        </p>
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
  )
}
