import PageHero from '../components/PageHero'

export default function ContactPage() {
  return (
    <>
      <PageHero variant="contact" eyebrow="Contact" title="Based in Mumbai. Built for the world." />

      <section className="page-section">
        <div className="container">
          <div className="address-card">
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
