import PageHero from '../components/PageHero'
import { useInView } from '../hooks/useInView'

export default function ContactPage() {
  const details = useInView()

  return (
    <>
      <PageHero variant="contact" eyebrow="Contact" title="Based in Mumbai. Built for the world." />

      <section className="page-section" ref={details.ref}>
        <div className="container">
          <div className={`address-card reveal ${details.isVisible ? 'is-visible' : ''}`}>
            <p className="address-card__title">Zeovus Ventures Pvt. Ltd.</p>
            <p className="address-card__line">
              Unit No. 419, 4th Floor, Master Mind V, Royal Palm Estate,
              <br />
              Aarey Milk Colony, Goregaon (East),
              <br />
              Mumbai – 400065
            </p>
            <p className="address-card__line">
              <a href="mailto:connect@zeovus.com">connect@zeovus.com</a>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
