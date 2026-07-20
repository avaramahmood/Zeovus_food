import PageHero from '../components/PageHero'
import CertList from '../components/CertList'
import EnquiryForm from '../components/EnquiryForm'
import { useInView } from '../hooks/useInView'
import { PARTNERSHIP_OPTIONS, WHY_ZEOVUS, HOW_IT_WORKS } from '../data/partnerOptions'

export default function PartnerPage() {
  const options = useInView()
  const why = useInView()
  const how = useInView()
  const form = useInView()
  const certs = useInView()

  return (
    <>
      <PageHero
        variant="partner"
        eyebrow="Your brand. Our manufacturing."
        title="We build what you sell."
        sub="Private label, custom formulation, new categories, or distribution rights — tell us the brief."
      />

      <section className="page-section" ref={options.ref}>
        <div className="container">
          <div className={`page-section__head reveal ${options.isVisible ? 'is-visible' : ''}`}>
            <p className="eyebrow">Partnership options</p>
            <h2 className="section-heading">Four ways to work with us.</h2>
          </div>
          <div className="info-grid">
            {PARTNERSHIP_OPTIONS.map((opt, i) => (
              <div
                className={`info-card reveal ${options.isVisible ? 'is-visible' : ''}`}
                key={opt.key}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <h3 className="info-card__title">{opt.name}</h3>
                <p className="info-card__body">{opt.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-section--tint" ref={why.ref}>
        <div className="container">
          <div className={`page-section__head reveal ${why.isVisible ? 'is-visible' : ''}`}>
            <p className="eyebrow">Why Zeovus</p>
            <h2 className="section-heading">Six reasons brands manufacture with us.</h2>
          </div>
          <div className="info-grid">
            {WHY_ZEOVUS.map((reason, i) => (
              <div
                className={`info-card reveal ${why.isVisible ? 'is-visible' : ''}`}
                key={reason.title}
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <h3 className="info-card__title">{reason.title}</h3>
                <p className="info-card__body">{reason.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section" ref={how.ref}>
        <div className="container">
          <div className={`page-section__head reveal ${how.isVisible ? 'is-visible' : ''}`}>
            <p className="eyebrow">How it works</p>
            <h2 className="section-heading">From brief to shelf.</h2>
          </div>
          <div className={`step-row reveal reveal-delay-1 ${how.isVisible ? 'is-visible' : ''}`}>
            {HOW_IT_WORKS.map((step) => (
              <div className="step" key={step}>
                <p className="step__label">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-section--tint" ref={form.ref}>
        <div className="container">
          <div className={`page-section__head reveal ${form.isVisible ? 'is-visible' : ''}`}>
            <p className="eyebrow">Get in touch</p>
            <h2 className="section-heading">
              Tell us what you&rsquo;re building — we&rsquo;ll tell you how fast we can
              manufacture it.
            </h2>
          </div>
          <div className={`reveal reveal-delay-1 ${form.isVisible ? 'is-visible' : ''}`}>
            <EnquiryForm />
          </div>
        </div>
      </section>

      <section className="page-section" ref={certs.ref}>
        <div className="container">
          <div className={`page-section__head reveal ${certs.isVisible ? 'is-visible' : ''}`}>
            <p className="section-sub">Every partnership manufactured to the same certified standard.</p>
          </div>
          <CertList />
        </div>
      </section>
    </>
  )
}
