// Shared interior-page hero: kicker + headline + optional subhead/CTA over a
// per-page gradient (see .page-hero--<variant> in pages.css).
export default function PageHero({ variant, eyebrow, title, sub, cta, id }) {
  return (
    <section id={id} className={`page-hero page-hero--${variant}`}>
      <p className="page-hero__eyebrow">{eyebrow}</p>
      <h1 className="page-hero__title">{title}</h1>
      {sub && <p className="page-hero__sub">{sub}</p>}
      {cta && <div className="page-hero__cta">{cta}</div>}
    </section>
  )
}
