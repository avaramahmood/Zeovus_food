import { useInView } from '../hooks/useInView'

// Shared interior-page hero: kicker + headline + optional subhead/CTA over a
// per-page gradient (see .page-hero--<variant> in pages.css). Reveals with
// the same fade+translateY utility (.reveal) used across the new pages,
// staggered via reveal-delay-N — a simpler, non-scroll-scrubbed variant of
// DiscoverSection's letter reveal, appropriate for a hero that isn't part of
// one continuous scroll sequence.
export default function PageHero({ variant, eyebrow, title, sub, cta, id }) {
  const { ref, isVisible } = useInView({ threshold: 0.1 })

  return (
    <section id={id} className={`page-hero page-hero--${variant}`} ref={ref}>
      <p className={`page-hero__eyebrow reveal ${isVisible ? 'is-visible' : ''}`}>{eyebrow}</p>
      <h1 className={`page-hero__title reveal reveal-delay-1 ${isVisible ? 'is-visible' : ''}`}>{title}</h1>
      {sub && (
        <p className={`page-hero__sub reveal reveal-delay-2 ${isVisible ? 'is-visible' : ''}`}>{sub}</p>
      )}
      {cta && (
        <div className={`page-hero__cta reveal reveal-delay-3 ${isVisible ? 'is-visible' : ''}`}>{cta}</div>
      )}
    </section>
  )
}
